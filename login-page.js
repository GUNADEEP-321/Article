/**
 * TechBlog Login Page System
 * Handles login page functionality and redirects
 */

class LoginPage {
    constructor() {
        this.authSystemReady = false;
        this.init();
    }

    init() {
        try {
            this.setupEventListeners();
            this.waitForAuthSystem();
            console.log('Login Page initialized successfully');
        } catch (error) {
            console.error('Failed to initialize Login Page:', error);
        }
    }

    waitForAuthSystem() {
        // Hide loading overlay if it exists
        this.hideLoadingOverlay();
        
        // Wait for auth system to be ready with proper error handling
        const checkAuth = () => {
            if (window.userAuth && typeof window.userAuth.isLoggedIn === 'function') {
                this.authSystemReady = true;
                console.log('Auth system is ready');
                this.checkIfAlreadyLoggedIn();
            } else {
                console.log('Waiting for auth system...');
                setTimeout(checkAuth, 200);
            }
        };
        checkAuth();
    }
    
    hideLoadingOverlay() {
        try {
            const loadingOverlay = document.getElementById('loadingOverlay');
            if (loadingOverlay) {
                loadingOverlay.style.display = 'none';
                console.log('Loading overlay hidden');
            }
        } catch (error) {
            console.error('Error hiding loading overlay:', error);
        }
    }

    checkIfAlreadyLoggedIn() {
        try {
            if (this.authSystemReady && window.userAuth.isLoggedIn()) {
                console.log('User already logged in, redirecting to dashboard');
                window.location.href = 'user-dashboard.html';
            }
        } catch (error) {
            console.error('Error checking login status:', error);
        }
    }

    setupEventListeners() {
        const setupEvents = () => {
            try {
                console.log('Setting up event listeners');
                
                // Tab switching
                document.addEventListener('click', (e) => {
                    if (e.target.classList.contains('login-tab')) {
                        console.log('Tab clicked:', e.target.dataset.tab);
                        this.switchTab(e.target.dataset.tab);
                    }
                });
                
                // Form submissions
                document.addEventListener('submit', (e) => {
                    console.log('Form submitted:', e.target.id);
                    
                    if (e.target.id === 'loginForm') {
                        e.preventDefault();
                        this.handleLogin();
                    }
                    
                    if (e.target.id === 'registerForm') {
                        e.preventDefault();
                        this.handleRegister();
                    }
                });
                
                console.log('Event listeners set up successfully');
            } catch (error) {
                console.error('Error setting up event listeners:', error);
            }
        };
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', setupEvents);
        } else {
            setupEvents();
        }
    }

    switchTab(tab) {
        // Update tabs
        document.querySelectorAll('.login-tab').forEach(tabBtn => {
            tabBtn.classList.toggle('active', tabBtn.dataset.tab === tab);
        });
        
        // Update forms
        document.querySelectorAll('.login-form').forEach(form => {
            form.classList.toggle('active', form.dataset.form === tab);
        });
        
        // Clear any messages
        this.hideMessage();
    }

    handleLogin() {
        try {
            console.log('Handling login...');
            
            const emailOrUsername = document.getElementById('loginEmailOrUsername')?.value.trim();
            const password = document.getElementById('loginPassword')?.value;
            
            if (!emailOrUsername || !password) {
                this.showMessage('Please fill in all fields', 'error');
                return false;
            }
            
            if (!this.authSystemReady || !window.userAuth) {
                this.showMessage('Authentication system not ready. Please refresh the page and try again.', 'error');
                console.error('Auth system not ready');
                return false;
            }
            
            // Add loading state
            const submitBtn = document.querySelector('#loginForm button[type="submit"]');
            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
            }
            
            console.log('Attempting login for:', emailOrUsername);
            const result = window.userAuth.login({ emailOrUsername, password });
            console.log('Login result:', result);
            
            // Remove loading state
            if (submitBtn) {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
            
            this.showMessage(result.message, result.success ? 'success' : 'error');
            
            if (result.success) {
                console.log('Login successful, redirecting to home page...');
                
                // Show success message
                this.showMessage(`Welcome back, ${result.user.fullName || result.user.username}! Redirecting to home page...`, 'success');
                
                // Redirect to home page with success parameter
                setTimeout(() => {
                    window.location.href = 'index.html?login=success&user=' + encodeURIComponent(result.user.username);
                }, 2000);
                return true;
            }
            
            return false;
        } catch (error) {
            console.error('Error during login:', error);
            this.showMessage('An error occurred during login. Please try again.', 'error');
            
            // Remove loading state on error
            const submitBtn = document.querySelector('#loginForm button[type="submit"]');
            if (submitBtn) {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
            
            return false;
        }
    }

    handleRegister() {
        try {
            console.log('Handling registration...');
            
            const fullName = document.getElementById('registerFullName')?.value.trim();
            const username = document.getElementById('registerUsername')?.value.trim();
            const email = document.getElementById('registerEmail')?.value.trim();
            const password = document.getElementById('registerPassword')?.value;
            const confirmPassword = document.getElementById('registerConfirmPassword')?.value;
            
            if (!fullName || !username || !email || !password || !confirmPassword) {
                this.showMessage('Please fill in all fields', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                this.showMessage('Passwords do not match', 'error');
                return;
            }
            
            if (!this.authSystemReady || !window.userAuth) {
                this.showMessage('Authentication system not ready. Please refresh the page and try again.', 'error');
                console.error('Auth system not ready');
                return;
            }
            
            console.log('Attempting registration for:', username);
            const result = window.userAuth.register({ fullName, username, email, password });
            console.log('Registration result:', result);
            
            this.showMessage(result.message, result.success ? 'success' : 'error');
            
            if (result.success) {
                console.log('Registration successful, auto-logging in...');
                setTimeout(() => {
                    const loginResult = window.userAuth.login({ emailOrUsername: email, password });
                    if (loginResult.success) {
                        console.log('Auto-login successful, redirecting to home page...');
                        
                        // Show welcome message for new user
                        this.showMessage(`Welcome to TechBlog, ${loginResult.user.fullName}! Redirecting to home page...`, 'success');
                        
                        // Redirect to home page with registration success parameter
                        setTimeout(() => {
                            window.location.href = 'index.html?register=success&user=' + encodeURIComponent(loginResult.user.username);
                        }, 2000);
                    } else {
                        console.error('Auto-login failed:', loginResult.message);
                        this.showMessage('Registration successful! Please login manually.', 'success');
                        this.switchTab('login');
                    }
                }, 1500);
            }
        } catch (error) {
            console.error('Error during registration:', error);
            this.showMessage('An error occurred during registration. Please try again.', 'error');
        }
    }

    showMessage(message, type = 'info') {
        try {
            const messageEl = document.getElementById('loginMessage');
            if (!messageEl) {
                console.error('Login message element not found');
                return;
            }
            
            messageEl.textContent = message;
            messageEl.className = `login-message ${type}`;
            messageEl.style.display = 'block';
            console.log('Message shown:', message, type);
        } catch (error) {
            console.error('Error showing message:', error);
        }
    }

    hideMessage() {
        try {
            const messageEl = document.getElementById('loginMessage');
            if (messageEl) {
                messageEl.style.display = 'none';
            }
        } catch (error) {
            console.error('Error hiding message:', error);
        }
    }
}

// Initialize the login page
window.LoginPage = LoginPage;

// Auto-initialize when DOM is ready with comprehensive error handling
try {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            try {
                window.loginPage = new LoginPage();
                console.log('LoginPage initialized on DOMContentLoaded');
            } catch (error) {
                console.error('Error initializing LoginPage on DOMContentLoaded:', error);
            }
        });
    } else {
        window.loginPage = new LoginPage();
        console.log('LoginPage initialized immediately');
    }
} catch (error) {
    console.error('Error setting up LoginPage initialization:', error);
}

console.log('Login Page System loaded successfully');

// Create a test user for immediate testing
setTimeout(() => {
    if (window.userAuth && typeof window.userAuth.register === 'function') {
        const testUser = {
            fullName: 'Test User',
            username: 'testuser',
            email: 'test@techblog.com',
            password: 'test123'
        };
        
        // Check if test user already exists
        const existingUsers = JSON.parse(localStorage.getItem('techblog_users') || '[]');
        const userExists = existingUsers.find(user => user.email === testUser.email || user.username === testUser.username);
        
        if (!userExists) {
            window.userAuth.register(testUser);
            console.log('Test user created - Email: test@techblog.com, Password: test123');
        } else {
            console.log('Test user already exists - Email: test@techblog.com, Password: test123');
        }
    }
}, 500);