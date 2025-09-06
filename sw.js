// TechBlog Service Worker - Advanced Caching & Performance
const CACHE_NAME = 'techblog-v1.0.0';
const CACHE_VERSION = 1;

// Cache strategies
const CACHE_STRATEGIES = {
    CACHE_FIRST: 'cache-first',
    NETWORK_FIRST: 'network-first',
    STALE_WHILE_REVALIDATE: 'stale-while-revalidate',
    NETWORK_ONLY: 'network-only',
    CACHE_ONLY: 'cache-only'
};

// Resource categories with their caching strategies
const CACHE_CONFIG = {
    // Static assets - Cache first
    static: {
        pattern: /\.(css|js|png|jpg|jpeg|gif|svg|ico|woff|woff2)$/,
        strategy: CACHE_STRATEGIES.CACHE_FIRST,
        maxAge: 86400000, // 24 hours
        maxEntries: 100
    },
    
    // HTML pages - Network first with fallback
    pages: {
        pattern: /\.html$/,
        strategy: CACHE_STRATEGIES.NETWORK_FIRST,
        maxAge: 3600000, // 1 hour
        maxEntries: 50
    },
    
    // API data - Stale while revalidate
    api: {
        pattern: /\/api\//,
        strategy: CACHE_STRATEGIES.STALE_WHILE_REVALIDATE,
        maxAge: 300000, // 5 minutes
        maxEntries: 100
    },
    
    // Images - Cache first with long expiry
    images: {
        pattern: /\.(jpg|jpeg|png|gif|webp|avif)$/,
        strategy: CACHE_STRATEGIES.CACHE_FIRST,
        maxAge: 604800000, // 7 days
        maxEntries: 200
    },
    
    // External CDN resources
    cdn: {
        pattern: /^https:\/\/(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)/,
        strategy: CACHE_STRATEGIES.STALE_WHILE_REVALIDATE,
        maxAge: 86400000, // 24 hours
        maxEntries: 50
    }
};

// Critical resources to cache immediately
const PRECACHE_RESOURCES = [
    '/',
    '/index.html',
    '/article.html',
    '/styles.css',
    '/script.js',
    '/performance-optimizer.js',
    '/reading-focused.js',
    '/logo-icon.svg',
    '/favicon.svg'
];

// Performance metrics
let performanceMetrics = {
    cacheHits: 0,
    cacheMisses: 0,
    networkRequests: 0,
    averageResponseTime: 0,
    offlineRequests: 0
};

// Install event - Cache critical resources
self.addEventListener('install', event => {
    console.log('🔧 Service Worker installing...');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('📦 Precaching critical resources...');
                return cache.addAll(PRECACHE_RESOURCES.map(url => new Request(url, { cache: 'reload' })));
            })
            .then(() => {
                console.log('✅ Service Worker installed successfully');
                self.skipWaiting();
            })
            .catch(error => {
                console.error('❌ Service Worker installation failed:', error);
            })
    );
});

// Activate event - Clean up old caches
self.addEventListener('activate', event => {
    console.log('🚀 Service Worker activating...');
    
    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                const deletePromises = cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => {
                        console.log('🗑️ Deleting old cache:', name);
                        return caches.delete(name);
                    });
                
                return Promise.all(deletePromises);
            })
            .then(() => {
                console.log('✅ Service Worker activated');
                return self.clients.claim();
            })
    );
});

// Fetch event - Handle all network requests
self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);
    
    // Skip non-HTTP requests
    if (!request.url.startsWith('http')) {
        return;
    }
    
    // Skip POST, PUT, DELETE requests for caching
    if (request.method !== 'GET') {
        return;
    }
    
    // Determine cache strategy
    const cacheStrategy = getCacheStrategy(request);
    
    if (cacheStrategy) {
        event.respondWith(handleRequest(request, cacheStrategy));
    }
});

// Determine the appropriate cache strategy for a request
function getCacheStrategy(request) {
    const url = request.url;
    
    for (const [category, config] of Object.entries(CACHE_CONFIG)) {
        if (config.pattern.test(url)) {
            return config;
        }
    }
    
    // Default strategy for unmatched requests
    return {
        strategy: CACHE_STRATEGIES.NETWORK_FIRST,
        maxAge: 3600000, // 1 hour
        maxEntries: 50
    };
}

// Handle request with appropriate caching strategy
async function handleRequest(request, config) {
    const startTime = Date.now();
    
    try {
        switch (config.strategy) {
            case CACHE_STRATEGIES.CACHE_FIRST:
                return await cacheFirst(request, config);
            
            case CACHE_STRATEGIES.NETWORK_FIRST:
                return await networkFirst(request, config);
            
            case CACHE_STRATEGIES.STALE_WHILE_REVALIDATE:
                return await staleWhileRevalidate(request, config);
            
            case CACHE_STRATEGIES.NETWORK_ONLY:
                return await networkOnly(request);
            
            case CACHE_STRATEGIES.CACHE_ONLY:
                return await cacheOnly(request);
            
            default:
                return await networkFirst(request, config);
        }
    } finally {
        // Track performance
        const responseTime = Date.now() - startTime;
        updatePerformanceMetrics(responseTime);
    }
}

// Cache First Strategy
async function cacheFirst(request, config) {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
        // Check if cache is still valid
        const cacheTime = getCacheTimestamp(cachedResponse);
        if (Date.now() - cacheTime < config.maxAge) {
            performanceMetrics.cacheHits++;
            return cachedResponse;
        }
    }
    
    // Cache miss or expired - fetch from network
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            await cacheResponse(cache, request, networkResponse.clone(), config);
        }
        performanceMetrics.networkRequests++;
        return networkResponse;
    } catch (error) {
        // Network failed - return stale cache if available
        if (cachedResponse) {
            return cachedResponse;
        }
        return createErrorResponse();
    }
}

// Network First Strategy
async function networkFirst(request, config) {
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cacheResponse(cache, request, networkResponse.clone(), config);
        }
        performanceMetrics.networkRequests++;
        return networkResponse;
    } catch (error) {
        // Network failed - try cache
        const cache = await caches.open(CACHE_NAME);
        const cachedResponse = await cache.match(request);
        
        if (cachedResponse) {
            performanceMetrics.cacheHits++;
            return cachedResponse;
        }
        
        performanceMetrics.offlineRequests++;
        return createOfflineResponse(request);
    }
}

// Stale While Revalidate Strategy
async function staleWhileRevalidate(request, config) {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);
    
    // Start network request (don't await)
    const networkPromise = fetch(request)
        .then(response => {
            if (response.ok) {
                cacheResponse(cache, request, response.clone(), config);
            }
            return response;
        })
        .catch(() => null);
    
    // Return cached response immediately if available
    if (cachedResponse) {
        performanceMetrics.cacheHits++;
        // Update cache in background
        networkPromise.then(response => {
            if (response) {
                performanceMetrics.networkRequests++;
            }
        });
        return cachedResponse;
    }
    
    // No cached response - wait for network
    try {
        const networkResponse = await networkPromise;
        if (networkResponse) {
            performanceMetrics.networkRequests++;
            return networkResponse;
        }
    } catch (error) {
        // Network failed
    }
    
    return createErrorResponse();
}

// Network Only Strategy
async function networkOnly(request) {
    performanceMetrics.networkRequests++;
    return fetch(request);
}

// Cache Only Strategy
async function cacheOnly(request) {
    const cache = await caches.open(CACHE_NAME);
    const response = await cache.match(request);
    
    if (response) {
        performanceMetrics.cacheHits++;
        return response;
    }
    
    return createErrorResponse();
}

// Cache response with metadata
async function cacheResponse(cache, request, response, config) {
    if (!response || !response.ok) {
        return;
    }
    
    // Add timestamp header for cache validation
    const responseWithTimestamp = new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: {
            ...Object.fromEntries(response.headers.entries()),
            'sw-cache-timestamp': Date.now().toString()
        }
    });
    
    await cache.put(request, responseWithTimestamp);
    
    // Maintain cache size limits
    await maintainCacheSize(cache, config.maxEntries);
}

// Get cache timestamp from response
function getCacheTimestamp(response) {
    const timestamp = response.headers.get('sw-cache-timestamp');
    return timestamp ? parseInt(timestamp) : 0;
}

// Maintain cache size by removing oldest entries
async function maintainCacheSize(cache, maxEntries) {
    if (!maxEntries) return;
    
    const keys = await cache.keys();
    if (keys.length <= maxEntries) return;
    
    // Sort by cache timestamp and remove oldest
    const entries = await Promise.all(
        keys.map(async key => {
            const response = await cache.match(key);
            return {
                key,
                timestamp: getCacheTimestamp(response)
            };
        })
    );
    
    entries.sort((a, b) => a.timestamp - b.timestamp);
    
    const toDelete = entries.slice(0, keys.length - maxEntries);
    await Promise.all(toDelete.map(entry => cache.delete(entry.key)));
}

// Create error response for failed requests
function createErrorResponse() {
    return new Response(
        JSON.stringify({
            error: 'Network request failed and no cached version available',
            offline: true,
            timestamp: Date.now()
        }),
        {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'application/json' }
        }
    );
}

// Create offline response with fallback content
function createOfflineResponse(request) {
    const url = new URL(request.url);
    
    // For HTML pages, return offline page
    if (request.headers.get('accept')?.includes('text/html')) {
        return new Response(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Offline - TechBlog</title>
                <style>
                    body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
                    .offline-message { max-width: 500px; margin: 0 auto; }
                    .retry-btn { background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; }
                </style>
            </head>
            <body>
                <div class="offline-message">
                    <h1>📡 You're Offline</h1>
                    <p>It looks like you've lost your internet connection. Don't worry, you can still browse cached articles!</p>
                    <button class="retry-btn" onclick="window.location.reload()">Try Again</button>
                </div>
                <script>
                    // Auto-retry when online
                    window.addEventListener('online', () => window.location.reload());
                </script>
            </body>
            </html>
        `, {
            status: 200,
            headers: { 'Content-Type': 'text/html' }
        });
    }
    
    return createErrorResponse();
}

// Update performance metrics
function updatePerformanceMetrics(responseTime) {
    const totalRequests = performanceMetrics.cacheHits + performanceMetrics.networkRequests;
    performanceMetrics.averageResponseTime = 
        (performanceMetrics.averageResponseTime * (totalRequests - 1) + responseTime) / totalRequests;
}

// Message handling for communication with main thread
self.addEventListener('message', event => {
    const { type, data } = event.data;
    
    switch (type) {
        case 'GET_PERFORMANCE_METRICS':
            event.ports[0].postMessage({
                type: 'PERFORMANCE_METRICS',
                data: performanceMetrics
            });
            break;
            
        case 'CLEAR_CACHE':
            clearCache(data.cacheNames);
            break;
            
        case 'UPDATE_CACHE_CONFIG':
            // Update cache configuration
            Object.assign(CACHE_CONFIG, data.config);
            break;
            
        case 'SKIP_WAITING':
            self.skipWaiting();
            break;
    }
});

// Clear specific caches
async function clearCache(cacheNames) {
    if (!cacheNames) {
        cacheNames = await caches.keys();
    }
    
    await Promise.all(cacheNames.map(name => caches.delete(name)));
    console.log('🗑️ Caches cleared:', cacheNames);
}

// Periodic cache cleanup
setInterval(async () => {
    const cache = await caches.open(CACHE_NAME);
    const keys = await cache.keys();
    
    for (const key of keys) {
        const response = await cache.match(key);
        const cacheTime = getCacheTimestamp(response);
        const url = key.url;
        
        // Find matching config
        const config = getCacheStrategy({ url });
        
        // Remove expired entries
        if (Date.now() - cacheTime > config.maxAge) {
            await cache.delete(key);
        }
    }
}, 3600000); // Every hour

console.log('🚀 TechBlog Service Worker loaded');