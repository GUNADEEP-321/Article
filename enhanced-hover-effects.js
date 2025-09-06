// Enhanced Hover Effects with Advanced JavaScript Functionalities
class EnhancedHoverEffects {
    constructor() {
        this.isInitialized = false;
        this.mousePosition = { x: 0, y: 0 };
        this.hoveredElements = new Set();
        this.animationFrameId = null;
        this.init();
    }

    init() {
        if (this.isInitialized) return;
        
        document.addEventListener('DOMContentLoaded', () => {
            this.setupGlobalMouseTracking();
            this.setupArticleCardEffects();
            this.setupButtonEffects();
            this.setupNavigationEffects();
            this.setupImageEffects();
            this.setupAffiliateProductEffects();
            this.setupSupportButtonEffects();
            this.setupCursorEffects();
            this.setupParallaxEffects();
            this.setupMagneticEffects();
            this.setupRippleEffects();
            this.isInitialized = true;
        });
    }

    // Global mouse position tracking
    setupGlobalMouseTracking() {
        document.addEventListener('mousemove', (e) => {
            this.mousePosition.x = e.clientX;
            this.mousePosition.y = e.clientY;
            this.updateCustomCursor(e);
        });
    }

    // Enhanced article card hover effects
    setupArticleCardEffects() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '50px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.enhanceArticleCard(entry.target);
                }
            });
        }, observerOptions);

        // Observe existing cards
        document.querySelectorAll('.article-card').forEach(card => {
            observer.observe(card);
        });

        // Observe dynamically added cards
        const articlesGrid = document.querySelector('.articles-grid, #relatedArticlesGrid');
        if (articlesGrid) {
            const gridObserver = new MutationObserver((mutations) => {
                mutations.forEach(mutation => {
                    mutation.addedNodes.forEach(node => {
                        if (node.nodeType === 1 && node.classList.contains('article-card')) {
                            observer.observe(node);
                            this.enhanceArticleCard(node);
                        }
                    });
                });
            });
            gridObserver.observe(articlesGrid, { childList: true });
        }
    }

    enhanceArticleCard(card) {
        if (card.dataset.enhanced) return;
        card.dataset.enhanced = 'true';

        // Add gradient overlay
        const overlay = document.createElement('div');
        overlay.className = 'hover-gradient-overlay';
        card.appendChild(overlay);

        // Add shine effect
        const shine = document.createElement('div');
        shine.className = 'hover-shine-effect';
        card.appendChild(shine);

        // Add floating elements
        this.addFloatingElements(card);

        let tiltTimeout;
        
        card.addEventListener('mouseenter', (e) => {
            this.hoveredElements.add(card);
            card.classList.add('card-hovered');
            
            // Smooth scale and elevation
            card.style.transform = 'translateY(-12px) scale(1.02)';
            card.style.boxShadow = '0 25px 50px rgba(0, 212, 255, 0.15)';
            card.style.zIndex = '10';
            
            // Animate overlay
            overlay.style.opacity = '1';
            
            // Trigger related animations
            this.animateCardContent(card);
            this.startShineAnimation(shine);
        });

        card.addEventListener('mousemove', (e) => {
            clearTimeout(tiltTimeout);
            tiltTimeout = setTimeout(() => {
                this.applyTiltEffect(card, e);
                this.updateShinePosition(shine, card, e);
            }, 16); // ~60fps
        });

        card.addEventListener('mouseleave', () => {
            this.hoveredElements.delete(card);
            card.classList.remove('card-hovered');
            
            // Reset transforms
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '';
            card.style.zIndex = '';
            
            // Reset overlay
            overlay.style.opacity = '0';
            
            // Reset tilt
            this.resetTiltEffect(card);
            this.stopShineAnimation(shine);
        });
    }

    // 3D tilt effect
    applyTiltEffect(element, event) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = (event.clientX - centerX) / (rect.width / 2);
        const deltaY = (event.clientY - centerY) / (rect.height / 2);
        
        const rotateX = deltaY * -8; // Max 8 degrees
        const rotateY = deltaX * 8;
        
        element.style.transform = `translateY(-12px) scale(1.02) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }

    resetTiltEffect(element) {
        element.style.transform = 'translateY(0) scale(1) perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }

    // Animate card content
    animateCardContent(card) {
        const title = card.querySelector('.article-title');
        const excerpt = card.querySelector('.article-excerpt');
        const image = card.querySelector('.article-image');
        const stats = card.querySelectorAll('.stat');

        if (title) {
            title.style.transform = 'translateY(-2px)';
            title.style.color = 'var(--accent-primary)';
        }

        if (excerpt) {
            excerpt.style.transform = 'translateY(-1px)';
            excerpt.style.opacity = '0.9';
        }

        if (image) {
            image.style.transform = 'scale(1.05)';
            image.style.filter = 'brightness(1.1) saturate(1.2)';
        }

        stats.forEach((stat, index) => {
            setTimeout(() => {
                stat.style.transform = 'translateY(-1px) scale(1.05)';
                stat.style.color = 'var(--accent-primary)';
            }, index * 50);
        });

        // Reset on mouse leave
        card.addEventListener('mouseleave', () => {
            if (title) {
                title.style.transform = '';
                title.style.color = '';
            }
            if (excerpt) {
                excerpt.style.transform = '';
                excerpt.style.opacity = '';
            }
            if (image) {
                image.style.transform = '';
                image.style.filter = '';
            }
            stats.forEach(stat => {
                stat.style.transform = '';
                stat.style.color = '';
            });
        }, { once: true });
    }

    // Shine effect animation
    startShineAnimation(shine) {
        shine.style.opacity = '1';
        shine.style.animation = 'shine-sweep 1.5s ease-in-out infinite';
    }

    stopShineAnimation(shine) {
        shine.style.opacity = '0';
        shine.style.animation = '';
    }

    updateShinePosition(shine, card, event) {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        
        shine.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.2) 0%, transparent 70%)`;
    }

    // Enhanced button effects
    setupButtonEffects() {
        document.querySelectorAll('.btn').forEach(btn => {
            this.enhanceButton(btn);
        });

        // Watch for dynamically added buttons
        const observer = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === 1) {
                        if (node.classList.contains('btn')) {
                            this.enhanceButton(node);
                        }
                        node.querySelectorAll?.('.btn').forEach(btn => {
                            this.enhanceButton(btn);
                        });
                    }
                });
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    enhanceButton(btn) {
        if (btn.dataset.enhanced) return;
        btn.dataset.enhanced = 'true';

        // Add ripple container
        const rippleContainer = document.createElement('div');
        rippleContainer.className = 'btn-ripple-container';
        btn.appendChild(rippleContainer);

        // Add glow effect
        const glow = document.createElement('div');
        glow.className = 'btn-glow-effect';
        btn.appendChild(glow);

        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-3px) scale(1.02)';
            glow.style.opacity = '1';
            
            // Animate icon if present
            const icon = btn.querySelector('i');
            if (icon) {
                icon.style.transform = 'rotate(5deg) scale(1.1)';
            }
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
            glow.style.opacity = '0';
            
            const icon = btn.querySelector('i');
            if (icon) {
                icon.style.transform = '';
            }
        });

        btn.addEventListener('click', (e) => {
            this.createRippleEffect(e, rippleContainer);
        });
    }

    // Enhanced navigation effects
    setupNavigationEffects() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            const underline = document.createElement('div');
            underline.className = 'nav-link-underline';
            link.appendChild(underline);

            link.addEventListener('mouseenter', () => {
                underline.style.width = '100%';
                underline.style.opacity = '1';
                link.style.transform = 'translateY(-2px)';
            });

            link.addEventListener('mouseleave', () => {
                if (!link.classList.contains('active')) {
                    underline.style.width = '0';
                    underline.style.opacity = '0';
                }
                link.style.transform = '';
            });
        });

        // Logo hover effect
        const logo = document.querySelector('.nav-logo');
        if (logo) {
            logo.addEventListener('mouseenter', () => {
                const logoIcon = logo.querySelector('.logo-icon');
                if (logoIcon) {
                    logoIcon.style.transform = 'rotate(360deg) scale(1.1)';
                }
            });

            logo.addEventListener('mouseleave', () => {
                const logoIcon = logo.querySelector('.logo-icon');
                if (logoIcon) {
                    logoIcon.style.transform = '';
                }
            });
        }
    }

    // Enhanced image effects
    setupImageEffects() {
        document.querySelectorAll('.article-image, .product-image').forEach(img => {
            this.enhanceImage(img);
        });
    }

    enhanceImage(img) {
        if (img.dataset.enhanced) return;
        img.dataset.enhanced = 'true';

        const container = img.parentElement;
        
        // Add zoom overlay
        const zoomOverlay = document.createElement('div');
        zoomOverlay.className = 'image-zoom-overlay';
        zoomOverlay.innerHTML = '<i class="fas fa-search-plus"></i>';
        container.appendChild(zoomOverlay);

        container.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.1)';
            img.style.filter = 'brightness(1.1) contrast(1.1)';
            zoomOverlay.style.opacity = '1';
        });

        container.addEventListener('mouseleave', () => {
            img.style.transform = '';
            img.style.filter = '';
            zoomOverlay.style.opacity = '0';
        });

        // Click to zoom
        container.addEventListener('click', () => {
            this.createImageModal(img);
        });
    }

    // Affiliate product hover effects
    setupAffiliateProductEffects() {
        document.querySelectorAll('.affiliate-product').forEach(product => {
            this.enhanceAffiliateProduct(product);
        });
    }

    enhanceAffiliateProduct(product) {
        if (product.dataset.enhanced) return;
        product.dataset.enhanced = 'true';

        const badge = document.createElement('div');
        badge.className = 'product-hover-badge';
        badge.innerHTML = '<i class="fas fa-star"></i> Featured';
        product.appendChild(badge);

        product.addEventListener('mouseenter', () => {
            product.style.transform = 'translateY(-8px) scale(1.02)';
            badge.style.opacity = '1';
            badge.style.transform = 'translateY(0)';
            
            // Animate rating stars
            const stars = product.querySelectorAll('.fa-star');
            stars.forEach((star, index) => {
                setTimeout(() => {
                    star.style.transform = 'scale(1.2) rotate(5deg)';
                    star.style.color = '#ffd700';
                }, index * 50);
            });
        });

        product.addEventListener('mouseleave', () => {
            product.style.transform = '';
            badge.style.opacity = '0';
            badge.style.transform = 'translateY(-10px)';
            
            const stars = product.querySelectorAll('.fa-star');
            stars.forEach(star => {
                star.style.transform = '';
                star.style.color = '';
            });
        });
    }

    // Support button effects
    setupSupportButtonEffects() {
        document.querySelectorAll('.support-btn').forEach(btn => {
            this.enhanceSupportButton(btn);
        });
    }

    enhanceSupportButton(btn) {
        if (btn.dataset.enhanced) return;
        btn.dataset.enhanced = 'true';

        const amount = btn.querySelector('.amount');
        const desc = btn.querySelector('.desc');

        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-5px) scale(1.05)';
            btn.style.boxShadow = '0 15px 30px rgba(0, 212, 255, 0.2)';
            
            if (amount) {
                amount.style.transform = 'scale(1.2)';
                amount.style.color = 'var(--accent-primary)';
            }
            
            if (desc) {
                desc.style.transform = 'translateY(-2px)';
            }
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
            btn.style.boxShadow = '';
            
            if (amount) {
                amount.style.transform = '';
                amount.style.color = '';
            }
            
            if (desc) {
                desc.style.transform = '';
            }
        });
    }

    // Custom cursor effects
    setupCursorEffects() {
        // Create custom cursor
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        document.body.appendChild(cursor);

        const cursorDot = document.createElement('div');
        cursorDot.className = 'cursor-dot';
        cursor.appendChild(cursorDot);

        let cursorTimeout;

        document.addEventListener('mousemove', (e) => {
            clearTimeout(cursorTimeout);
            cursor.style.opacity = '1';
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';

            cursorTimeout = setTimeout(() => {
                cursor.style.opacity = '0';
            }, 2000);
        });

        // Cursor interactions
        document.querySelectorAll('a, button, .article-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('cursor-hover');
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('cursor-hover');
            });
        });
    }

    // Parallax effects
    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.hero-section, .article-image');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(el => {
                const rate = scrolled * -0.5;
                el.style.transform = `translateY(${rate}px)`;
            });
        });
    }

    // Magnetic effect for buttons
    setupMagneticEffects() {
        const magneticElements = document.querySelectorAll('.btn-primary, .btn-premium');
        
        magneticElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const deltaX = (e.clientX - centerX) * 0.15;
                const deltaY = (e.clientY - centerY) * 0.15;
                
                el.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.02)`;
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }

    // Ripple effects
    setupRippleEffects() {
        document.querySelectorAll('.article-card, .btn').forEach(el => {
            el.addEventListener('click', (e) => {
                this.createRippleEffect(e, el);
            });
        });
    }

    createRippleEffect(event, element) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Floating elements for cards
    addFloatingElements(card) {
        for (let i = 0; i < 3; i++) {
            const float = document.createElement('div');
            float.className = 'floating-element';
            float.style.left = Math.random() * 100 + '%';
            float.style.top = Math.random() * 100 + '%';
            float.style.animationDelay = Math.random() * 2 + 's';
            card.appendChild(float);
        }
    }

    // Image modal
    createImageModal(img) {
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="image-modal-overlay">
                <div class="image-modal-content">
                    <button class="image-modal-close">
                        <i class="fas fa-times"></i>
                    </button>
                    <img src="${img.src}" alt="${img.alt}" class="modal-image-large">
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close functionality
        modal.querySelector('.image-modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.querySelector('.image-modal-overlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                modal.remove();
            }
        });
        
        setTimeout(() => modal.classList.add('active'), 100);
    }

    updateCustomCursor(event) {
        // Update cursor based on hovered element
        const cursor = document.querySelector('.custom-cursor');
        if (!cursor) return;

        const hoveredElement = document.elementFromPoint(event.clientX, event.clientY);
        
        if (hoveredElement?.closest('.article-card')) {
            cursor.classList.add('cursor-card');
        } else if (hoveredElement?.closest('button, a')) {
            cursor.classList.add('cursor-button');
        } else {
            cursor.classList.remove('cursor-card', 'cursor-button');
        }
    }
}

// Initialize enhanced hover effects
window.enhancedHoverEffects = new EnhancedHoverEffects();

// Expose utility functions
window.triggerHoverAnimation = (element) => {
    if (window.enhancedHoverEffects) {
        window.enhancedHoverEffects.enhanceArticleCard(element);
    }
};

console.log('Enhanced Hover Effects loaded successfully!');