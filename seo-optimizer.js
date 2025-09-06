// Advanced SEO Optimization System
class SEOOptimizer {
    constructor() {
        this.config = {
            siteName: 'TechBlog',
            siteUrl: 'https://techblog.com',
            author: 'GunaDeep',
            defaultImage: '/logo-icon.svg',
            twitter: '@techblog',
            facebook: 'techblog',
            language: 'en',
            locale: 'en_US'
        };
        
        this.structuredData = new Map();
        this.metaTags = new Map();
        this.currentPage = this.detectPageType();
        
        this.init();
    }

    // Initialize SEO optimization
    init() {
        console.log('🔍 SEO Optimizer initializing...');
        
        // Core SEO enhancements
        this.optimizeBasicMeta();
        this.setupStructuredData();
        this.optimizeOpenGraph();
        this.optimizeTwitterCards();
        this.setupCanonicalUrls();
        this.generateSitemap();
        this.setupRobotsTxt();
        this.optimizePageSpeed();
        this.setupAnalytics();
        
        console.log('✅ SEO Optimizer ready');
    }

    // Detect current page type
    detectPageType() {
        const path = window.location.pathname;
        const search = window.location.search;
        
        if (path.includes('article.html')) {
            return {
                type: 'article',
                id: new URLSearchParams(search).get('id')
            };
        } else if (path.includes('dashboard.html')) {
            return { type: 'dashboard' };
        } else if (path === '/' || path.includes('index.html')) {
            return { type: 'homepage' };
        }
        
        return { type: 'page' };
    }

    // Optimize basic meta tags
    optimizeBasicMeta() {
        const page = this.currentPage;
        
        // Set page title based on type
        this.setPageTitle(page);
        
        // Set meta description
        this.setMetaDescription(page);
        
        // Set meta keywords
        this.setMetaKeywords(page);
        
        // Set author and publication info
        this.setAuthorMeta();
        
        // Set language and locale
        this.setLanguageMeta();
        
        // Set viewport and mobile optimization
        this.setMobileMeta();
        
        console.log('📝 Basic meta tags optimized');
    }

    // Set optimized page title
    setPageTitle(page) {
        let title = '';
        
        switch (page.type) {
            case 'article':
                const articleTitle = document.getElementById('articleTitle')?.textContent;
                title = articleTitle ? `${articleTitle} | ${this.config.siteName}` : 
                        `Article ${page.id} | ${this.config.siteName}`;
                break;
            case 'homepage':
                title = `${this.config.siteName} - Your Ultimate Tech Destination`;
                break;
            case 'dashboard':
                title = `Analytics Dashboard | ${this.config.siteName}`;
                break;
            default:
                title = this.config.siteName;
        }
        
        document.title = title;
        this.setMetaTag('property', 'og:title', title);
        this.setMetaTag('name', 'twitter:title', title);
    }

    // Set meta description
    setMetaDescription(page) {
        let description = '';
        
        switch (page.type) {
            case 'article':
                const articleLead = document.getElementById('articleLead')?.textContent;
                description = articleLead || 
                    'Explore the latest developments in technology and learn from expert insights.';
                break;
            case 'homepage':
                description = 'Discover 100,000+ tech articles covering programming, AI, web development, and cutting-edge tech trends. Your ultimate destination for technology insights.';
                break;
            case 'dashboard':
                description = 'Monitor your TechBlog performance with comprehensive analytics and insights.';
                break;
            default:
                description = 'TechBlog - Your ultimate destination for technology insights and programming tutorials.';
        }
        
        this.setMetaTag('name', 'description', description);
        this.setMetaTag('property', 'og:description', description);
        this.setMetaTag('name', 'twitter:description', description);
    }

    // Set meta keywords
    setMetaKeywords(page) {
        let keywords = ['technology', 'programming', 'web development', 'AI', 'machine learning', 'tutorials'];
        
        if (page.type === 'article') {
            const category = document.getElementById('articleCategory')?.textContent?.toLowerCase();
            if (category) {
                keywords.unshift(category);
            }
            
            // Extract keywords from article tags
            const tags = document.querySelectorAll('#articleTags .tag');
            tags.forEach(tag => {
                keywords.push(tag.textContent.toLowerCase());
            });
        }
        
        this.setMetaTag('name', 'keywords', keywords.join(', '));
    }

    // Set author meta information
    setAuthorMeta() {
        this.setMetaTag('name', 'author', this.config.author);
        this.setMetaTag('name', 'publisher', this.config.siteName);
        this.setMetaTag('property', 'article:author', this.config.author);
        
        if (this.currentPage.type === 'article') {
            const authorName = document.getElementById('authorName')?.textContent;
            if (authorName) {
                this.setMetaTag('name', 'author', authorName);
                this.setMetaTag('property', 'article:author', authorName);
            }
        }
    }

    // Set language and locale meta
    setLanguageMeta() {
        this.setMetaTag('property', 'og:locale', this.config.locale);
        this.setMetaTag('name', 'language', this.config.language);
        
        // Set HTML lang attribute
        document.documentElement.lang = this.config.language;
    }

    // Set mobile optimization meta
    setMobileMeta() {
        this.setMetaTag('name', 'viewport', 'width=device-width, initial-scale=1.0, maximum-scale=5.0');
        this.setMetaTag('name', 'format-detection', 'telephone=no');
        this.setMetaTag('name', 'mobile-web-app-capable', 'yes');
        this.setMetaTag('name', 'apple-mobile-web-app-capable', 'yes');
        this.setMetaTag('name', 'apple-mobile-web-app-status-bar-style', 'default');
    }

    // Setup structured data (JSON-LD)
    setupStructuredData() {
        const page = this.currentPage;
        
        // Website structured data
        this.addStructuredData('website', {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            'name': this.config.siteName,
            'url': this.config.siteUrl,
            'description': 'Technology blog with programming tutorials and tech insights',
            'publisher': {
                '@type': 'Person',
                'name': this.config.author
            },
            'potentialAction': {
                '@type': 'SearchAction',
                'target': `${this.config.siteUrl}/search?q={search_term_string}`,
                'query-input': 'required name=search_term_string'
            }
        });
        
        // Organization structured data
        this.addStructuredData('organization', {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            'name': this.config.siteName,
            'url': this.config.siteUrl,
            'logo': `${this.config.siteUrl}/logo-icon.svg`,
            'founder': {
                '@type': 'Person',
                'name': this.config.author
            }
        });
        
        // Page-specific structured data
        if (page.type === 'article') {
            this.setupArticleStructuredData(page);
        } else if (page.type === 'homepage') {
            this.setupHomepageStructuredData();
        }
        
        console.log('🏗️ Structured data configured');
    }

    // Setup article structured data
    setupArticleStructuredData(page) {
        const title = document.getElementById('articleTitle')?.textContent;
        const description = document.getElementById('articleLead')?.textContent;
        const author = document.getElementById('authorName')?.textContent || this.config.author;
        const category = document.getElementById('articleCategory')?.textContent;
        const image = document.getElementById('articleImage')?.src;
        const datePublished = document.getElementById('articleDate')?.textContent;
        
        if (title) {
            this.addStructuredData('article', {
                '@context': 'https://schema.org',
                '@type': 'Article',
                'headline': title,
                'description': description,
                'image': image || `${this.config.siteUrl}${this.config.defaultImage}`,
                'author': {
                    '@type': 'Person',
                    'name': author
                },
                'publisher': {
                    '@type': 'Organization',
                    'name': this.config.siteName,
                    'logo': {
                        '@type': 'ImageObject',
                        'url': `${this.config.siteUrl}/logo-icon.svg`
                    }
                },
                'datePublished': this.parseDate(datePublished),
                'dateModified': new Date().toISOString(),
                'mainEntityOfPage': {
                    '@type': 'WebPage',
                    '@id': window.location.href
                },
                'articleSection': category,
                'keywords': this.extractKeywords()
            });
        }
    }

    // Setup homepage structured data
    setupHomepageStructuredData() {
        this.addStructuredData('blog', {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            'name': this.config.siteName,
            'description': 'Technology blog with programming tutorials and tech insights',
            'url': this.config.siteUrl,
            'author': {
                '@type': 'Person',
                'name': this.config.author
            },
            'publisher': {
                '@type': 'Organization',
                'name': this.config.siteName
            }
        });
    }

    // Optimize Open Graph tags
    optimizeOpenGraph() {
        const page = this.currentPage;
        
        // Basic Open Graph tags
        this.setMetaTag('property', 'og:type', page.type === 'article' ? 'article' : 'website');
        this.setMetaTag('property', 'og:site_name', this.config.siteName);
        this.setMetaTag('property', 'og:url', window.location.href);
        
        // Set Open Graph image
        let ogImage = `${this.config.siteUrl}${this.config.defaultImage}`;
        if (page.type === 'article') {
            const articleImage = document.getElementById('articleImage')?.src;
            if (articleImage) {
                ogImage = articleImage;
            }
        }
        
        this.setMetaTag('property', 'og:image', ogImage);
        this.setMetaTag('property', 'og:image:width', '1200');
        this.setMetaTag('property', 'og:image:height', '630');
        this.setMetaTag('property', 'og:image:type', 'image/png');
        
        // Article-specific Open Graph
        if (page.type === 'article') {
            const author = document.getElementById('authorName')?.textContent;
            const category = document.getElementById('articleCategory')?.textContent;
            const publishDate = document.getElementById('articleDate')?.textContent;
            
            this.setMetaTag('property', 'article:author', author || this.config.author);
            this.setMetaTag('property', 'article:section', category);
            this.setMetaTag('property', 'article:published_time', this.parseDate(publishDate));
            this.setMetaTag('property', 'article:modified_time', new Date().toISOString());
        }
        
        console.log('📱 Open Graph tags optimized');
    }

    // Optimize Twitter Card tags
    optimizeTwitterCards() {
        this.setMetaTag('name', 'twitter:card', 'summary_large_image');
        this.setMetaTag('name', 'twitter:site', this.config.twitter);
        this.setMetaTag('name', 'twitter:creator', this.config.twitter);
        
        // Set Twitter image
        const ogImage = document.querySelector('meta[property="og:image"]')?.content;
        if (ogImage) {
            this.setMetaTag('name', 'twitter:image', ogImage);
        }
        
        console.log('🐦 Twitter Cards optimized');
    }

    // Setup canonical URLs
    setupCanonicalUrls() {
        const canonical = document.createElement('link');
        canonical.rel = 'canonical';
        canonical.href = window.location.href.split('#')[0]; // Remove fragment
        
        // Remove existing canonical
        const existing = document.querySelector('link[rel="canonical"]');
        if (existing) {
            existing.remove();
        }
        
        document.head.appendChild(canonical);
        
        // Add alternate URLs for different languages/versions
        this.setupAlternateUrls();
        
        console.log('🔗 Canonical URLs configured');
    }

    // Setup alternate URLs
    setupAlternateUrls() {
        // Add hreflang for different languages (future enhancement)
        const hreflang = document.createElement('link');
        hreflang.rel = 'alternate';
        hreflang.hreflang = 'en';
        hreflang.href = window.location.href;
        document.head.appendChild(hreflang);
    }

    // Generate sitemap
    generateSitemap() {
        if (this.currentPage.type === 'homepage') {
            this.createSitemapFile();
        }
        
        console.log('🗺️ Sitemap generation initiated');
    }

    // Create sitemap file
    createSitemapFile() {
        const sitemap = {
            urls: [
                {
                    loc: this.config.siteUrl + '/',
                    changefreq: 'daily',
                    priority: '1.0',
                    lastmod: new Date().toISOString()
                },
                {
                    loc: this.config.siteUrl + '/dashboard.html',
                    changefreq: 'weekly',
                    priority: '0.8',
                    lastmod: new Date().toISOString()
                }
            ]
        };
        
        // Add article URLs (simulate for first 100 articles)
        for (let i = 1; i <= 100; i++) {
            sitemap.urls.push({
                loc: `${this.config.siteUrl}/article.html?id=${i}`,
                changefreq: 'weekly',
                priority: '0.9',
                lastmod: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
            });
        }
        
        // Store sitemap data for server generation
        localStorage.setItem('seo_sitemap', JSON.stringify(sitemap));
    }

    // Setup robots.txt
    setupRobotsTxt() {
        const robotsTxt = `User-agent: *
Allow: /

# Sitemap
Sitemap: ${this.config.siteUrl}/sitemap.xml

# Disallow admin areas
Disallow: /admin/
Disallow: /private/

# Allow CSS and JS
Allow: /*.css$
Allow: /*.js$

# Crawl delay
Crawl-delay: 1`;
        
        // Store robots.txt for server configuration
        localStorage.setItem('seo_robots', robotsTxt);
        
        console.log('🤖 Robots.txt configured');
    }

    // Optimize page speed SEO factors
    optimizePageSpeed() {
        // Add resource hints
        this.addResourceHints();
        
        // Optimize images for SEO
        this.optimizeImagesForSEO();
        
        // Setup critical CSS
        this.setupCriticalCSS();
        
        console.log('⚡ Page speed SEO optimized');
    }

    // Add resource hints for better performance
    addResourceHints() {
        const hints = [
            { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
            { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
            { rel: 'dns-prefetch', href: 'https://cdnjs.cloudflare.com' },
            { rel: 'dns-prefetch', href: 'https://picsum.photos' }
        ];
        
        hints.forEach(hint => {
            const link = document.createElement('link');
            link.rel = hint.rel;
            link.href = hint.href;
            if (hint.crossorigin) link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
        });
    }

    // Optimize images for SEO
    optimizeImagesForSEO() {
        document.querySelectorAll('img').forEach(img => {
            // Add alt text if missing
            if (!img.alt && img.src) {
                img.alt = this.generateAltText(img);
            }
            
            // Add loading attribute
            if (!img.loading) {
                img.loading = 'lazy';
            }
            
            // Add dimensions if missing
            if (!img.width || !img.height) {
                this.addImageDimensions(img);
            }
        });
    }

    // Generate alt text for images
    generateAltText(img) {
        const src = img.src.toLowerCase();
        const context = img.closest('.article-card, .article-content');
        
        if (context) {
            const title = context.querySelector('.article-title, #articleTitle')?.textContent;
            if (title) {
                return `Image for ${title}`;
            }
        }
        
        if (src.includes('logo')) return `${this.config.siteName} logo`;
        if (src.includes('author') || src.includes('avatar')) return 'Author profile picture';
        if (src.includes('article')) return 'Article featured image';
        
        return 'Image';
    }

    // Add image dimensions
    addImageDimensions(img) {
        img.onload = () => {
            if (!img.width) img.width = img.naturalWidth;
            if (!img.height) img.height = img.naturalHeight;
        };
    }

    // Setup critical CSS
    setupCriticalCSS() {
        // Mark critical CSS as important
        const criticalStyles = document.querySelector('style, link[rel="stylesheet"]');
        if (criticalStyles) {
            criticalStyles.dataset.critical = 'true';
        }
    }

    // Setup analytics for SEO tracking
    setupAnalytics() {
        // Track SEO-relevant events
        this.trackSEOEvents();
        
        // Setup Google Analytics integration
        this.setupGoogleAnalytics();
        
        console.log('📊 SEO analytics configured');
    }

    // Track SEO events
    trackSEOEvents() {
        // Track page views
        if (window.trackEvent) {
            window.trackEvent('seo_page_view', {
                page_type: this.currentPage.type,
                page_title: document.title,
                page_url: window.location.href
            });
        }
        
        // Track search queries
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('keyup', (e) => {
                if (e.key === 'Enter' && window.trackEvent) {
                    window.trackEvent('seo_search', {
                        query: e.target.value,
                        page: this.currentPage.type
                    });
                }
            });
        }
    }

    // Setup Google Analytics (placeholder)
    setupGoogleAnalytics() {
        // Add Google Analytics tracking code
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID';
        document.head.appendChild(script);
        
        const gaScript = document.createElement('script');
        gaScript.textContent = `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
        `;
        document.head.appendChild(gaScript);
    }

    // Utility methods
    setMetaTag(attribute, name, content) {
        if (!content) return;
        
        const selector = `meta[${attribute}="${name}"]`;
        let meta = document.querySelector(selector);
        
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute(attribute, name);
            document.head.appendChild(meta);
        }
        
        meta.content = content;
        this.metaTags.set(name, content);
    }

    addStructuredData(type, data) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
        
        this.structuredData.set(type, data);
    }

    parseDate(dateString) {
        if (!dateString) return new Date().toISOString();
        
        try {
            return new Date(dateString).toISOString();
        } catch {
            return new Date().toISOString();
        }
    }

    extractKeywords() {
        const keywords = [];
        
        // Extract from article tags
        const tags = document.querySelectorAll('#articleTags .tag');
        tags.forEach(tag => keywords.push(tag.textContent));
        
        // Extract from category
        const category = document.getElementById('articleCategory')?.textContent;
        if (category) keywords.push(category);
        
        return keywords.join(', ');
    }

    // Get SEO analysis
    getSEOAnalysis() {
        return {
            pageType: this.currentPage.type,
            title: document.title,
            metaTags: Object.fromEntries(this.metaTags),
            structuredData: Object.fromEntries(this.structuredData),
            images: {
                total: document.querySelectorAll('img').length,
                withAlt: document.querySelectorAll('img[alt]').length,
                withDimensions: document.querySelectorAll('img[width][height]').length
            },
            performance: {
                hasCanonical: !!document.querySelector('link[rel="canonical"]'),
                hasRobots: !!document.querySelector('meta[name="robots"]'),
                hasViewport: !!document.querySelector('meta[name="viewport"]')
            }
        };
    }
}

// Initialize SEO optimizer
const seoOptimizer = new SEOOptimizer();

// Make available globally
window.SEOOptimizer = seoOptimizer;

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SEOOptimizer;
}

console.log('🎯 SEO optimization system loaded');