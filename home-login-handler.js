/**
 * Home Page Login Success Handler
 * Manages login success feedback and user welcome messages
 */

class HomePageLoginHandler {
    constructor() {
        this.init();
    }

    init() {
        this.checkLoginSuccess();
        this.setupUserWelcome();
        console.log('Home Page Login Handler initialized');
    }

    checkLoginSuccess() {
        // Check URL parameters for login/registration success
        const urlParams = new URLSearchParams(window.location.search);
        const loginSuccess = urlParams.get('login');
        const registerSuccess = urlParams.get('register');
        const username = urlParams.get('user');

        if (loginSuccess === 'success' && username) {
            this.showLoginSuccessMessage(username, 'login');
        } else if (registerSuccess === 'success' && username) {
            this.showLoginSuccessMessage(username, 'register');
        }

        // Clean up URL parameters after showing message
        if (loginSuccess || registerSuccess) {
            setTimeout(() => {
                this.cleanupURL();
            }, 5000);
        }
    }

    showLoginSuccessMessage(username, type) {
        // Wait for auth system to be ready
        const showMessage = () => {
            if (window.userAuth && window.userAuth.getCurrentUser()) {
                const currentUser = window.userAuth.getCurrentUser();
                const displayName = currentUser.fullName || currentUser.username;
                
                let message, icon;
                if (type === 'register') {
                    message = `🎉 Welcome to TechBlog, ${displayName}! Your account has been created successfully.`;
                    icon = 'fas fa-user-plus';
                } else {
                    message = `👋 Welcome back, ${displayName}! You're now logged in.`;
                    icon = 'fas fa-sign-in-alt';
                }

                this.createWelcomeNotification(message, icon, type);
                this.updateHeroSection(displayName, type);
                this.highlightUserMenu();
            } else {
                setTimeout(showMessage, 100);
            }
        };
        
        showMessage();
    }

    createWelcomeNotification(message, icon, type) {
        // Create welcome notification
        const notification = document.createElement('div');
        notification.className = `welcome-notification ${type}`;
        notification.innerHTML = `
            <div class=\"notification-content\">
                <div class=\"notification-icon\">
                    <i class=\"${icon}\"></i>
                </div>
                <div class=\"notification-message\">
                    <h4>${type === 'register' ? 'Account Created!' : 'Welcome Back!'}</h4>
                    <p>${message}</p>
                </div>
                <button class=\"notification-close\" onclick=\"this.parentElement.parentElement.remove()\">
                    <i class=\"fas fa-times\"></i>
                </button>
            </div>
            <div class=\"notification-progress\"></div>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Auto-hide after 8 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.classList.add('hide');
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 500);
            }
        }, 8000);

        // Start progress bar animation
        const progressBar = notification.querySelector('.notification-progress');
        if (progressBar) {
            setTimeout(() => {
                progressBar.style.transform = 'scaleX(0)';
            }, 100);
        }
    }

    updateHeroSection(displayName, type) {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        
        if (heroTitle && heroSubtitle) {
            // Store original content
            if (!heroTitle.dataset.original) {
                heroTitle.dataset.original = heroTitle.innerHTML;
                heroSubtitle.dataset.original = heroSubtitle.innerHTML;
            }

            // Temporarily update hero section
            if (type === 'register') {
                heroTitle.innerHTML = `Welcome to <span class=\"gradient-text\">TechBlog</span>, ${displayName}!`;
                heroSubtitle.innerHTML = `Thanks for joining our community! Start exploring 100,000+ articles covering programming, AI, web development, and cutting-edge tech trends.`;
            } else {
                heroTitle.innerHTML = `Welcome back, <span class=\"gradient-text\">${displayName}</span>!`;
                heroSubtitle.innerHTML = `Continue your tech journey with personalized recommendations and the latest articles in your areas of interest.`;
            }

            // Add welcome animation
            heroTitle.classList.add('welcome-animation');
            heroSubtitle.classList.add('welcome-animation');

            // Restore original content after 6 seconds
            setTimeout(() => {
                heroTitle.innerHTML = heroTitle.dataset.original;
                heroSubtitle.innerHTML = heroSubtitle.dataset.original;
                heroTitle.classList.remove('welcome-animation');
                heroSubtitle.classList.remove('welcome-animation');
            }, 6000);
        }
    }

    highlightUserMenu() {
        // Highlight the user menu to draw attention
        setTimeout(() => {
            const userMenu = document.getElementById('userProfileMenu');
            if (userMenu && userMenu.style.display !== 'none') {
                userMenu.classList.add('highlight-pulse');
                
                // Remove highlight after animation
                setTimeout(() => {
                    userMenu.classList.remove('highlight-pulse');
                }, 3000);
            }
        }, 1000);
    }

    cleanupURL() {
        // Remove URL parameters without refreshing the page
        const url = new URL(window.location);
        url.searchParams.delete('login');
        url.searchParams.delete('register');
        url.searchParams.delete('user');
        window.history.replaceState({}, document.title, url.pathname + url.search);
    }

    setupUserWelcome() {
        // Set up welcome messages for returning users
        if (window.userAuth) {
            const checkUser = () => {
                const currentUser = window.userAuth.getCurrentUser();
                if (currentUser) {
                    this.setupPersonalizedExperience(currentUser);
                } else {
                    setTimeout(checkUser, 500);
                }
            };
            
            // Only check for existing users if no URL parameters
            const urlParams = new URLSearchParams(window.location.search);
            if (!urlParams.get('login') && !urlParams.get('register')) {
                setTimeout(checkUser, 1000);
            }
        }
    }

    setupPersonalizedExperience(user) {
        // Add subtle personalization for logged-in users
        const exploreBtn = document.getElementById('exploreBtn');
        if (exploreBtn) {
            const originalText = exploreBtn.innerHTML;
            exploreBtn.innerHTML = `<span>Continue Reading</span><i class=\"fas fa-arrow-right\"></i>`;
            exploreBtn.title = `Welcome back, ${user.fullName || user.username}!`;
        }

        // Update newsletter section for logged-in users
        const newsletterEmail = document.getElementById('newsletterEmail');
        if (newsletterEmail && user.email) {
            newsletterEmail.value = user.email;
            newsletterEmail.placeholder = 'Your email (already subscribed)';
        }
    }
}

// Add enhanced CSS for welcome notifications
const style = document.createElement('style');
style.textContent = `
    .welcome-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, rgba(0, 212, 255, 0.95) 0%, rgba(0, 153, 204, 0.95) 100%);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 16px;
        padding: 0;
        max-width: 400px;
        box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.3),
            0 0 0 1px rgba(255, 255, 255, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        z-index: 10000;
        transform: translateX(100%);
        opacity: 0;
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        overflow: hidden;
    }
    
    .welcome-notification.register {
        background: linear-gradient(135deg, rgba(34, 197, 94, 0.95) 0%, rgba(21, 128, 61, 0.95) 100%);
    }
    
    .welcome-notification.show {
        transform: translateX(0);
        opacity: 1;
    }
    
    .welcome-notification.hide {
        transform: translateX(100%);
        opacity: 0;
    }
    
    .notification-content {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding: 1.5rem;
        position: relative;
    }
    
    .notification-icon {
        width: 48px;
        height: 48px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }
    
    .notification-icon i {
        font-size: 1.5rem;
        color: white;
    }
    
    .notification-message {
        flex: 1;
        color: white;
    }
    
    .notification-message h4 {
        margin: 0 0 0.5rem 0;
        font-size: 1.1rem;
        font-weight: 700;
    }
    
    .notification-message p {
        margin: 0;
        font-size: 0.9rem;
        opacity: 0.9;
        line-height: 1.4;
    }
    
    .notification-close {
        position: absolute;
        top: 0.75rem;
        right: 0.75rem;
        background: rgba(255, 255, 255, 0.2);
        border: none;
        border-radius: 6px;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s ease;
        color: white;
        font-size: 0.75rem;
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.3);
    }
    
    .notification-progress {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 3px;
        background: rgba(255, 255, 255, 0.3);
        transform-origin: left;
        transition: transform 8s linear;
    }
    
    .welcome-animation {
        animation: welcomeGlow 2s ease-in-out;
    }
    
    @keyframes welcomeGlow {
        0%, 100% { text-shadow: none; }
        50% { text-shadow: 0 0 20px rgba(0, 212, 255, 0.5); }
    }
    
    .highlight-pulse {
        animation: highlightPulse 3s ease-in-out;
    }
    
    @keyframes highlightPulse {
        0%, 100% { box-shadow: none; }
        50% { box-shadow: 0 0 0 4px rgba(0, 212, 255, 0.3), 0 0 20px rgba(0, 212, 255, 0.2); }
    }
    
    /* Mobile responsiveness */
    @media (max-width: 768px) {
        .welcome-notification {
            top: 10px;
            right: 10px;
            left: 10px;
            max-width: none;
        }
        
        .notification-content {
            padding: 1rem;
            gap: 0.75rem;
        }
        
        .notification-icon {
            width: 40px;
            height: 40px;
        }
        
        .notification-icon i {
            font-size: 1.25rem;
        }
        
        .notification-message h4 {
            font-size: 1rem;
        }
        
        .notification-message p {
            font-size: 0.85rem;
        }
    }
`;
document.head.appendChild(style);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.homePageLoginHandler = new HomePageLoginHandler();
    });
} else {
    window.homePageLoginHandler = new HomePageLoginHandler();
}

// Export for external use
window.HomePageLoginHandler = HomePageLoginHandler;