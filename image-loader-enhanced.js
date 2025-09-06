// Enhanced Image Loader - Improved image loading with fallbacks and optimization
class EnhancedImageLoader {
    constructor() {
        this.fallbackImages = {
            article: 'https://via.placeholder.com/800x400/4f46e5/ffffff?text=TechBlog+Article',
            avatar: 'https://via.placeholder.com/150x150/06b6d4/ffffff?text=Author',
            thumbnail: 'https://via.placeholder.com/400x200/10b981/ffffff?text=Tech+Article',
            hero: 'https://via.placeholder.com/1200x600/8b5cf6/ffffff?text=TechBlog+Hero'
        };
        
        this.loadedImages = new Set();
        this.failedImages = new Set();
        this.imageQueue = [];
        this.isLoading = false;
        
        this.init();
    }

    init() {
        console.log('🖼️ Enhanced Image Loader initializing...');
        
        // Setup intersection observer for lazy loading
        this.setupLazyLoading();
        
        // Process existing images
        this.processExistingImages();
        
        // Setup error handling for all images
        this.setupGlobalErrorHandling();
        
        // Setup preloading for critical images
        this.preloadCriticalImages();
        
        console.log('✅ Enhanced Image Loader ready');
    }

    setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            this.lazyImageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        this.loadImage(img);
                        this.lazyImageObserver.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.1
            });
        }
    }

    processExistingImages() {
        // Find all images that need enhancement
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            this.enhanceImage(img);
        });
        
        // Also setup mutation observer for dynamically added images
        this.setupMutationObserver();
    }

    enhanceImage(img) {
        // Add loading class
        img.classList.add('enhanced-img');
        
        // Determine image type
        const imageType = this.getImageType(img);
        
        // Setup loading placeholder
        this.setupLoadingPlaceholder(img, imageType);
        
        // Setup error handling
        this.setupImageErrorHandling(img, imageType);
        
        // Apply lazy loading if supported
        if (this.lazyImageObserver && img.dataset.src) {
            this.lazyImageObserver.observe(img);
        } else if (img.src) {
            this.loadImage(img);
        }
    }

    getImageType(img) {
        // Determine image type based on class or context
        if (img.classList.contains('author-avatar') || img.closest('.author-section')) {
            return 'avatar';
        } else if (img.classList.contains('article-image') || img.closest('.article-hero')) {
            return 'article';
        } else if (img.closest('.hero-section')) {
            return 'hero';
        } else {
            return 'thumbnail';
        }
    }

    setupLoadingPlaceholder(img, imageType) {
        // Create loading container
        const container = document.createElement('div');
        container.className = 'image-loading-container';
        
        // Wrap image in container if not already wrapped
        if (!img.parentElement.classList.contains('image-loading-container')) {
            img.parentElement.insertBefore(container, img);
            container.appendChild(img);
        } else {
            container = img.parentElement;
        }
        
        // Add loading skeleton
        const skeleton = document.createElement('div');
        skeleton.className = 'image-skeleton';
        skeleton.innerHTML = `
            <div class="skeleton-shimmer"></div>
            <div class="skeleton-icon">
                <i class="fas fa-image"></i>
            </div>
        `;
        
        container.appendChild(skeleton);
        
        // Add container styles
        this.applyContainerStyles(container, imageType);
    }

    applyContainerStyles(container, imageType) {
        const styles = {
            avatar: {
                width: '60px',
                height: '60px',
                borderRadius: '50%'
            },
            article: {
                width: '100%',
                height: '400px',
                borderRadius: '12px'
            },
            hero: {
                width: '100%',
                height: '600px',
                borderRadius: '16px'
            },
            thumbnail: {
                width: '100%',
                height: '200px',
                borderRadius: '8px'
            }
        };
        
        const style = styles[imageType] || styles.thumbnail;
        
        Object.assign(container.style, {
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...style
        });
    }

    setupImageErrorHandling(img, imageType) {
        const originalSrc = img.src || img.dataset.src;
        
        img.addEventListener('error', () => {
            console.warn(`⚠️ Image failed to load: ${originalSrc}`);
            this.handleImageError(img, imageType, originalSrc);
        });
        
        img.addEventListener('load', () => {
            this.handleImageSuccess(img);
        });
    }

    loadImage(img) {
        const src = img.dataset.src || img.src;
        if (!src || this.loadedImages.has(src)) return;
        
        // Show loading state
        this.showLoadingState(img);
        
        // Create new image for preloading
        const tempImg = new Image();
        
        tempImg.onload = () => {
            img.src = src;
            this.loadedImages.add(src);
            this.handleImageSuccess(img);
        };
        
        tempImg.onerror = () => {
            this.failedImages.add(src);
            const imageType = this.getImageType(img);
            this.handleImageError(img, imageType, src);
        };
        
        // Start loading
        tempImg.src = src;
    }

    showLoadingState(img) {
        const container = img.closest('.image-loading-container');
        if (container) {
            container.classList.add('loading');
            const skeleton = container.querySelector('.image-skeleton');
            if (skeleton) {
                skeleton.style.display = 'flex';
            }
        }
    }

    handleImageSuccess(img) {
        const container = img.closest('.image-loading-container');
        
        // Remove loading state
        if (container) {
            container.classList.remove('loading');
            container.classList.add('loaded');
            
            const skeleton = container.querySelector('.image-skeleton');
            if (skeleton) {
                skeleton.style.display = 'none';
            }
        }
        
        // Add success animation
        img.style.opacity = '0';
        img.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            img.style.transition = 'all 0.6s ease';
            img.style.opacity = '1';
            img.style.transform = 'scale(1)';
        }, 100);
        
        // Remove any error states
        img.classList.remove('error');
        img.classList.add('loaded');
    }

    handleImageError(img, imageType, originalSrc) {
        const container = img.closest('.image-loading-container');
        
        // Remove loading state
        if (container) {
            container.classList.remove('loading');
            container.classList.add('error');
        }
        
        // Try fallback image
        const fallbackSrc = this.fallbackImages[imageType];
        
        if (fallbackSrc && img.src !== fallbackSrc) {
            console.log(`🔄 Trying fallback image for ${imageType}`);
            img.src = fallbackSrc;
            img.alt = `${imageType} placeholder`;
        } else {
            // Create error placeholder
            this.createErrorPlaceholder(img, imageType);
        }
        
        img.classList.add('error');
    }

    createErrorPlaceholder(img, imageType) {
        const container = img.closest('.image-loading-container') || img.parentElement;
        
        // Hide the broken image
        img.style.display = 'none';
        
        // Create error placeholder
        const errorPlaceholder = document.createElement('div');
        errorPlaceholder.className = 'image-error-placeholder';
        
        const icons = {
            avatar: 'fas fa-user',
            article: 'fas fa-file-alt',
            hero: 'fas fa-image',
            thumbnail: 'fas fa-image'
        };
        
        errorPlaceholder.innerHTML = `
            <div class="error-content">
                <i class="${icons[imageType] || 'fas fa-image'}"></i>
                <span>Image unavailable</span>
            </div>
        `;
        
        errorPlaceholder.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
            color: #dc2626;
            font-size: 0.9rem;
            text-align: center;
            width: 100%;
            height: 100%;
            min-height: 60px;
        `;
        
        container.appendChild(errorPlaceholder);
    }

    setupGlobalErrorHandling() {
        // Handle all image errors globally
        document.addEventListener('error', (e) => {
            if (e.target.tagName === 'IMG') {
                const img = e.target;
                if (!img.classList.contains('enhanced-img')) {
                    this.enhanceImage(img);
                }
            }
        }, true);
    }

    preloadCriticalImages() {
        // Preload hero images and important assets
        const criticalImages = [
            'logo-icon.svg',
            // Add any other critical images
        ];
        
        criticalImages.forEach(src => {
            this.preloadImage(src);
        });
    }

    preloadImage(src) {
        if (this.loadedImages.has(src)) return;
        
        const img = new Image();
        img.onload = () => {
            this.loadedImages.add(src);
            console.log(`✅ Preloaded: ${src}`);
        };
        img.onerror = () => {
            console.warn(`⚠️ Failed to preload: ${src}`);
        };
        img.src = src;
    }

    setupMutationObserver() {
        // Watch for dynamically added images
        const observer = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        // Check if the node is an image
                        if (node.tagName === 'IMG') {
                            this.enhanceImage(node);
                        }
                        
                        // Check for images within the added node
                        const images = node.querySelectorAll ? node.querySelectorAll('img') : [];
                        images.forEach(img => this.enhanceImage(img));
                    }
                });
            });
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // Public method to refresh all images
    refreshAllImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            if (img.src) {
                this.loadImage(img);
            }
        });
    }

    // Public method to update fallback images
    updateFallbackImages(newFallbacks) {
        Object.assign(this.fallbackImages, newFallbacks);
    }

    // Method to get loading statistics
    getStats() {
        return {
            loaded: this.loadedImages.size,
            failed: this.failedImages.size,
            total: document.querySelectorAll('img').length
        };
    }
}

// Add required CSS styles
const style = document.createElement('style');
style.textContent = `
    .enhanced-img {
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
    
    .image-loading-container {
        position: relative;
        overflow: hidden;
    }
    
    .image-loading-container.loading .enhanced-img {
        opacity: 0;
    }
    
    .image-skeleton {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
        z-index: 1;
    }
    
    .skeleton-shimmer {
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.4) 50%,
            transparent 100%
        );
        animation: shimmer 1.5s ease-in-out infinite;
    }
    
    @keyframes shimmer {
        0% { left: -100%; }
        100% { left: 100%; }
    }
    
    .skeleton-icon {
        color: #9ca3af;
        font-size: 2rem;
        z-index: 2;
    }
    
    .image-error-placeholder {
        border-radius: inherit;
    }
    
    .error-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
    }
    
    .error-content i {
        font-size: 1.5rem;
        opacity: 0.7;
    }
    
    .error-content span {
        font-size: 0.8rem;
        font-weight: 500;
    }
    
    /* Responsive adjustments */
    @media (max-width: 768px) {
        .skeleton-icon {
            font-size: 1.5rem;
        }
        
        .error-content i {
            font-size: 1.2rem;
        }
        
        .error-content span {
            font-size: 0.75rem;
        }
    }
    
    /* Image loading animations */
    .enhanced-img.loaded {
        animation: imageLoad 0.6s ease-out;
    }
    
    @keyframes imageLoad {
        from {
            opacity: 0;
            transform: scale(1.05);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    /* Error state styles */
    .image-loading-container.error {
        background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
    }
`;
document.head.appendChild(style);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.EnhancedImageLoader = new EnhancedImageLoader();
    });
} else {
    window.EnhancedImageLoader = new EnhancedImageLoader();
}

console.log('🖼️ Enhanced Image Loader system loaded');