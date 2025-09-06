// Advanced Performance Optimization System
class PerformanceOptimizer {
    constructor() {
        this.config = {
            lazyLoadThreshold: '50px',
            preloadCount: 5,
            imageCacheSize: 50,
            scriptCacheTimeout: 86400000, // 24 hours
            performanceMetrics: true,
            resourceHints: true
        };
        
        this.cache = {
            images: new Map(),
            scripts: new Map(),
            articles: new Map(),
            user: new Map()
        };
        
        this.metrics = {
            loadTimes: [],
            scriptLoads: [],
            imageLoads: [],
            cacheHits: 0,
            cacheMisses: 0
        };
        
        this.observers = new Map();
        this.pendingImages = new Set();
        this.loadedResources = new Set();
        
        this.init();
    }

    // Initialize performance optimization system
    init() {
        console.log('🚀 Performance Optimizer initializing...');
        
        // Core optimizations
        this.setupCriticalResourceHints();
        this.initializeLazyLoading();
        this.setupImageOptimization();
        this.initializeScriptLoading();
        this.setupCaching();
        this.setupPerformanceMonitoring();
        this.optimizeScrollPerformance();
        this.setupResourcePreloading();
        
        // Analytics integration
        this.trackPerformanceMetrics();
        
        console.log('✅ Performance Optimizer ready');
    }

    // Critical resource hints for better loading
    setupCriticalResourceHints() {
        const head = document.head;
        
        // DNS prefetch for external resources
        const prefetchUrls = [
            'https://cdnjs.cloudflare.com',
            'https://fonts.googleapis.com',
            'https://picsum.photos',
            'https://randomuser.me'
        ];
        
        prefetchUrls.forEach(url => {
            const link = document.createElement('link');
            link.rel = 'dns-prefetch';
            link.href = url;
            head.appendChild(link);
        });
        
        // Preconnect to critical resources
        const preconnectUrls = [
            'https://fonts.gstatic.com',
            'https://cdnjs.cloudflare.com'
        ];
        
        preconnectUrls.forEach(url => {
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = url;
            link.crossOrigin = 'anonymous';
            head.appendChild(link);
        });
        
        console.log('🔗 Resource hints configured');
    }

    // Advanced lazy loading with Intersection Observer
    initializeLazyLoading() {
        // Image lazy loading
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadLazyImage(entry.target);
                    imageObserver.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: this.config.lazyLoadThreshold,
            threshold: 0.01
        });
        
        // Content lazy loading
        const contentObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadLazyContent(entry.target);
                    contentObserver.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '100px',
            threshold: 0.1
        });
        
        this.observers.set('images', imageObserver);
        this.observers.set('content', contentObserver);
        
        // Setup lazy loading for existing elements
        this.setupExistingLazyElements();
        
        // Watch for new elements
        this.setupMutationObserver();
        
        console.log('👁️ Lazy loading initialized');
    }

    // Setup lazy loading for existing elements
    setupExistingLazyElements() {
        // Images
        document.querySelectorAll('img[data-src], img[loading="lazy"]').forEach(img => {
            this.makeLazyImage(img);
        });
        
        // Auto-detect images without lazy loading
        document.querySelectorAll('img:not([data-src]):not([loading])').forEach(img => {
            if (!img.src.includes('data:')) {
                this.convertToLazyImage(img);
            }
        });
        
        // Content sections
        document.querySelectorAll('.lazy-content, .article-card').forEach(element => {
            this.observers.get('content').observe(element);
        });
    }

    // Convert regular image to lazy loading
    convertToLazyImage(img) {
        if (img.src && !img.dataset.src) {
            img.dataset.src = img.src;
            img.src = this.generatePlaceholder(img.width || 300, img.height || 200);
            img.loading = 'lazy';
            this.makeLazyImage(img);
        }
    }

    // Make image lazy
    makeLazyImage(img) {
        img.classList.add('lazy-image');
        this.observers.get('images').observe(img);
    }

    // Load lazy image with optimization
    async loadLazyImage(img) {
        const startTime = performance.now();
        this.pendingImages.add(img);
        
        try {
            const src = img.dataset.src || img.src;
            const optimizedSrc = this.optimizeImageUrl(src, img);
            
            // Check cache first
            if (this.cache.images.has(optimizedSrc)) {
                img.src = this.cache.images.get(optimizedSrc);
                this.metrics.cacheHits++;
            } else {
                // Preload image
                const preloadImg = new Image();
                await new Promise((resolve, reject) => {
                    preloadImg.onload = resolve;
                    preloadImg.onerror = reject;
                    preloadImg.src = optimizedSrc;
                });
                
                // Cache the loaded image
                this.cache.images.set(optimizedSrc, optimizedSrc);
                this.metrics.cacheMisses++;
                
                img.src = optimizedSrc;
            }
            
            // Add loaded class for fade-in effect
            img.classList.add('loaded');
            img.classList.remove('lazy-image');
            
            // Track performance
            const loadTime = performance.now() - startTime;
            this.metrics.imageLoads.push(loadTime);
            
        } catch (error) {
            console.warn('Failed to load image:', img.dataset.src, error);
            img.classList.add('error');
        } finally {
            this.pendingImages.delete(img);
        }
    }

    // Optimize image URL based on viewport and device
    optimizeImageUrl(src, img) {
        if (!src.includes('picsum.photos') && !src.includes('randomuser.me')) {
            return src;
        }
        
        // Get optimal dimensions
        const rect = img.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        const width = Math.ceil((rect.width || img.width || 300) * dpr);
        const height = Math.ceil((rect.height || img.height || 200) * dpr);
        
        // Optimize for different services
        if (src.includes('picsum.photos')) {
            return src.replace(/\/(\d+)\/(\d+)/, `/${width}/${height}`);
        }
        
        return src;
    }

    // Generate placeholder image
    generatePlaceholder(width, height) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        
        // Create gradient placeholder
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#f0f0f0');
        gradient.addColorStop(1, '#e0e0e0');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        return canvas.toDataURL('image/svg+xml');
    }

    // Advanced image optimization
    setupImageOptimization() {
        // Add CSS for image optimization
        const style = document.createElement('style');
        style.textContent = `
            .lazy-image {
                opacity: 0;
                transition: opacity 0.3s ease;
                background: linear-gradient(45deg, #f0f0f0 25%, transparent 25%), 
                           linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), 
                           linear-gradient(45deg, transparent 75%, #f0f0f0 75%), 
                           linear-gradient(-45deg, transparent 75%, #f0f0f0 75%);
                background-size: 20px 20px;
                background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
            }
            
            .lazy-image.loaded {
                opacity: 1;
            }
            
            .lazy-image.error {
                opacity: 0.5;
                filter: grayscale(1);
            }
            
            img {
                image-rendering: auto;
                image-rendering: crisp-edges;
                image-rendering: -webkit-optimize-contrast;
            }
        `;
        document.head.appendChild(style);
        
        console.log('🖼️ Image optimization configured');
    }

    // Dynamic script loading with caching
    initializeScriptLoading() {
        this.scriptLoader = {
            loadScript: this.loadScript.bind(this),
            loadCSS: this.loadCSS.bind(this),
            preloadScript: this.preloadScript.bind(this)
        };
        
        // Setup module loading
        this.setupModuleLoading();
        
        console.log('📜 Script loading system ready');
    }

    // Load script with caching and error handling
    async loadScript(src, options = {}) {
        const startTime = performance.now();
        
        return new Promise((resolve, reject) => {
            // Check cache
            if (this.cache.scripts.has(src)) {
                const cached = this.cache.scripts.get(src);
                if (Date.now() - cached.timestamp < this.config.scriptCacheTimeout) {
                    resolve(cached.module);
                    this.metrics.cacheHits++;
                    return;
                }
            }
            
            const script = document.createElement('script');
            script.src = src;
            script.async = options.async !== false;
            script.defer = options.defer || false;
            
            if (options.module) {
                script.type = 'module';
            }
            
            script.onload = () => {
                const loadTime = performance.now() - startTime;
                this.metrics.scriptLoads.push(loadTime);
                
                // Cache the script
                this.cache.scripts.set(src, {
                    timestamp: Date.now(),
                    module: script
                });
                
                this.loadedResources.add(src);
                resolve(script);
            };
            
            script.onerror = () => {
                reject(new Error(`Failed to load script: ${src}`));
            };
            
            document.head.appendChild(script);
        });
    }

    // Load CSS with optimization
    async loadCSS(href, options = {}) {
        return new Promise((resolve, reject) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            
            if (options.media) {
                link.media = options.media;
            }
            
            link.onload = () => {
                this.loadedResources.add(href);
                resolve(link);
            };
            
            link.onerror = () => {
                reject(new Error(`Failed to load CSS: ${href}`));
            };
            
            document.head.appendChild(link);
        });
    }

    // Preload script
    preloadScript(src) {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'script';
        link.href = src;
        document.head.appendChild(link);
    }

    // Setup module loading for modern browsers
    setupModuleLoading() {
        if ('noModule' in HTMLScriptElement.prototype) {
            // Modern browsers - use ES modules
            this.moduleSupport = true;
        } else {
            // Legacy browsers - use transpiled bundles
            this.moduleSupport = false;
        }
    }

    // Advanced caching system
    setupCaching() {
        // Service Worker registration
        if ('serviceWorker' in navigator) {
            this.registerServiceWorker();
        }
        
        // Local storage caching
        this.setupLocalStorageCache();
        
        // Memory cache management
        this.setupMemoryCache();
        
        console.log('💾 Caching system initialized');
    }

    // Register service worker
    async registerServiceWorker() {
        try {
            const registration = await navigator.serviceWorker.register('/sw.js');
            console.log('Service Worker registered:', registration);
        } catch (error) {
            console.warn('Service Worker registration failed:', error);
        }
    }

    // Local storage cache for user data
    setupLocalStorageCache() {
        this.localCache = {
            get: (key) => {
                try {
                    const item = localStorage.getItem(`techblog_${key}`);
                    return item ? JSON.parse(item) : null;
                } catch {
                    return null;
                }
            },
            set: (key, value) => {
                try {
                    localStorage.setItem(`techblog_${key}`, JSON.stringify(value));
                } catch (error) {
                    console.warn('LocalStorage cache failed:', error);
                }
            },
            remove: (key) => {
                localStorage.removeItem(`techblog_${key}`);
            }
        };
    }

    // Memory cache management with size limits
    setupMemoryCache() {
        // Implement LRU cache for images
        setInterval(() => {
            if (this.cache.images.size > this.config.imageCacheSize) {
                const firstKey = this.cache.images.keys().next().value;
                this.cache.images.delete(firstKey);
            }
        }, 30000);
    }

    // Performance monitoring
    setupPerformanceMonitoring() {
        if (!this.config.performanceMetrics) return;
        
        // Monitor Core Web Vitals
        this.monitorWebVitals();
        
        // Monitor resource loading
        this.monitorResourceTiming();
        
        // Setup performance reporting
        this.setupPerformanceReporting();
        
        console.log('📊 Performance monitoring active');
    }

    // Monitor Core Web Vitals
    monitorWebVitals() {
        // Largest Contentful Paint (LCP)
        new PerformanceObserver((entryList) => {
            for (const entry of entryList.getEntries()) {
                console.log('LCP:', entry.startTime);
                this.metrics.lcp = entry.startTime;
            }
        }).observe({entryTypes: ['largest-contentful-paint']});
        
        // First Input Delay (FID)
        new PerformanceObserver((entryList) => {
            for (const entry of entryList.getEntries()) {
                console.log('FID:', entry.processingStart - entry.startTime);
                this.metrics.fid = entry.processingStart - entry.startTime;
            }
        }).observe({entryTypes: ['first-input']});
        
        // Cumulative Layout Shift (CLS)
        let clsValue = 0;
        new PerformanceObserver((entryList) => {
            for (const entry of entryList.getEntries()) {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                }
            }
            console.log('CLS:', clsValue);
            this.metrics.cls = clsValue;
        }).observe({entryTypes: ['layout-shift']});
    }

    // Monitor resource timing
    monitorResourceTiming() {
        new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (entry.entryType === 'resource') {
                    this.metrics.resourceTiming = this.metrics.resourceTiming || [];
                    this.metrics.resourceTiming.push({
                        name: entry.name,
                        duration: entry.duration,
                        size: entry.transferSize
                    });
                }
            }
        }).observe({entryTypes: ['resource']});
    }

    // Setup performance reporting
    setupPerformanceReporting() {
        // Report metrics periodically
        setInterval(() => {
            this.reportMetrics();
        }, 60000); // Every minute
        
        // Report on page unload
        window.addEventListener('beforeunload', () => {
            this.reportMetrics();
        });
    }

    // Optimize scroll performance
    optimizeScrollPerformance() {
        let ticking = false;
        
        const optimizedScrollHandler = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    // Efficient scroll handling
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', optimizedScrollHandler, { passive: true });
        
        console.log('📜 Scroll performance optimized');
    }

    // Handle scroll events efficiently
    handleScroll() {
        // Implement virtual scrolling for large lists
        const articleGrid = document.getElementById('articlesGrid');
        if (articleGrid && articleGrid.children.length > 100) {
            this.virtualizeList(articleGrid);
        }
    }

    // Virtual scrolling for large lists
    virtualizeList(container) {
        const items = Array.from(container.children);
        const itemHeight = 400; // Approximate item height
        const viewportHeight = window.innerHeight;
        const scrollTop = window.pageYOffset;
        
        const startIndex = Math.floor(scrollTop / itemHeight);
        const endIndex = Math.min(startIndex + Math.ceil(viewportHeight / itemHeight) + 2, items.length);
        
        items.forEach((item, index) => {
            if (index >= startIndex && index <= endIndex) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // Resource preloading
    setupResourcePreloading() {
        // Preload critical resources
        this.preloadCriticalResources();
        
        // Setup intelligent prefetching
        this.setupIntelligentPrefetch();
        
        console.log('🔮 Resource preloading configured');
    }

    // Preload critical resources
    preloadCriticalResources() {
        const criticalResources = [
            { href: '/styles.css', as: 'style' },
            { href: '/script.js', as: 'script' },
            { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap', as: 'style' }
        ];
        
        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource.href;
            link.as = resource.as;
            if (resource.crossorigin) link.crossOrigin = resource.crossorigin;
            document.head.appendChild(link);
        });
    }

    // Intelligent prefetching based on user behavior
    setupIntelligentPrefetch() {
        // Prefetch on hover
        document.addEventListener('mouseenter', (e) => {
            const link = e.target.closest('a[href*="article.html"]');
            if (link) {
                this.prefetchArticle(link.href);
            }
        }, true);
        
        // Prefetch popular articles
        setTimeout(() => {
            this.prefetchPopularContent();
        }, 3000);
    }

    // Prefetch article data
    prefetchArticle(url) {
        const articleId = new URL(url).searchParams.get('id');
        if (articleId && !this.cache.articles.has(articleId)) {
            // Simulate article data prefetch
            this.cache.articles.set(articleId, { prefetched: Date.now() });
        }
    }

    // Prefetch popular content
    prefetchPopularContent() {
        // Prefetch first 5 articles
        for (let i = 1; i <= this.config.preloadCount; i++) {
            this.prefetchArticle(`article.html?id=${i}`);
        }
    }

    // Mutation observer for dynamic content
    setupMutationObserver() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === 1) { // Element node
                        // Check for new images
                        const images = node.querySelectorAll?.('img') || (node.tagName === 'IMG' ? [node] : []);
                        images.forEach(img => {
                            if (!img.classList.contains('lazy-image')) {
                                this.convertToLazyImage(img);
                            }
                        });
                        
                        // Check for new content sections
                        const content = node.querySelectorAll?.('.article-card, .lazy-content') || [];
                        content.forEach(element => {
                            this.observers.get('content').observe(element);
                        });
                    }
                });
            });
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        
        this.observers.set('mutation', observer);
    }

    // Track performance metrics
    trackPerformanceMetrics() {
        // Track page load time
        window.addEventListener('load', () => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            this.metrics.pageLoad = loadTime;
            
            console.log(`📈 Page loaded in ${loadTime}ms`);
            
            // Report to analytics
            if (window.trackEvent) {
                window.trackEvent('performance', {
                    metric: 'page_load',
                    value: loadTime,
                    timestamp: Date.now()
                });
            }
        });
    }

    // Report performance metrics
    reportMetrics() {
        const report = {
            ...this.metrics,
            cacheHitRate: this.metrics.cacheHits / (this.metrics.cacheHits + this.metrics.cacheMisses) * 100,
            timestamp: Date.now()
        };
        
        console.log('Performance Report:', report);
        
        // Send to analytics if available
        if (window.trackEvent) {
            window.trackEvent('performance_report', report);
        }
    }

    // Get performance summary
    getPerformanceSummary() {
        return {
            metrics: this.metrics,
            cache: {
                images: this.cache.images.size,
                scripts: this.cache.scripts.size,
                articles: this.cache.articles.size
            },
            loading: {
                pendingImages: this.pendingImages.size,
                loadedResources: this.loadedResources.size
            }
        };
    }

    // Cleanup method
    cleanup() {
        this.observers.forEach(observer => observer.disconnect());
        this.cache.images.clear();
        console.log('Performance optimizer cleaned up');
    }
}

// Initialize performance optimizer
const performanceOptimizer = new PerformanceOptimizer();

// Make available globally
window.PerformanceOptimizer = performanceOptimizer;

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceOptimizer;
}

console.log('🎯 Performance optimization system loaded');