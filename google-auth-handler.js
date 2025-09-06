/**
 * Google OAuth Authentication Handler for TechBlog
 * Provides complete Google Sign-In integration with fallback options
 * Features: OAuth 2.0, profile management, secure token handling
 */

class GoogleAuthHandler {
    constructor() {
        // Replace this with your actual Google Client ID from Google Console
        this.clientId = '732488812409-op5il3e42rl4klg1h8da7huk7l85kplr.apps.googleusercontent.com';
        
        this.isGoogleApiLoaded = false;
        this.isInitialized = false;
        this.currentGoogleUser = null;
        
        // Set to false to use real Google OAuth (not demo)
        this.demoMode = false;
        
        this.init();
    }

    async init() {
        console.log('🔐 Initializing Google Authentication Handler...');
        
        // Wait for Google API to load
        await this.waitForGoogleApi();
        
        // Initialize Google Sign-In
        await this.initializeGoogleSignIn();
        
        // Setup event listeners
        this.setupEventListeners();
        
        console.log('✅ Google Authentication Handler initialized successfully');
    }

    async waitForGoogleApi() {
        return new Promise((resolve) => {
            const checkGoogleApi = () => {
                if (typeof google !== 'undefined' && google.accounts) {
                    this.isGoogleApiLoaded = true;
                    console.log('✅ Google API loaded successfully');
                    resolve();
                } else {
                    console.log('⏳ Waiting for Google API to load...');
                    setTimeout(checkGoogleApi, 100);
                }
            };
            
            checkGoogleApi();
        });
    }

    async initializeGoogleSignIn() {
        try {
            if (!this.isGoogleApiLoaded) {
                throw new Error('Google API not loaded');
            }

            // Initialize Google Identity Services
            google.accounts.id.initialize({
                client_id: this.clientId,
                callback: this.handleGoogleResponse.bind(this),
                auto_select: false,
                cancel_on_tap_outside: false,
                use_fedcm_for_prompt: false
            });

            this.isInitialized = true;
            console.log('✅ Google Sign-In initialized');
            
            // Update button states
            this.updateGoogleButtons();
            
        } catch (error) {
            console.error('❌ Failed to initialize Google Sign-In:', error);
            this.handleGoogleError(error);
        }
    }

    updateGoogleButtons() {
        const googleButtons = document.querySelectorAll('.google-btn');
        
        googleButtons.forEach(button => {
            if (this.isInitialized) {
                button.classList.remove('disabled');
                button.title = 'Sign in with Google';
                
                // Update button text to show it's ready
                const span = button.querySelector('span');
                if (span && span.textContent === 'Google (Loading...)') {
                    span.textContent = 'Google';
                }
            } else {
                button.classList.add('disabled');
                button.title = 'Google Sign-In is loading...';
                
                // Show loading state
                const span = button.querySelector('span');
                if (span) {
                    span.textContent = 'Google (Loading...)';
                }
            }
        });
    }

    setupEventListeners() {
        // Handle Google button clicks
        document.addEventListener('click', (e) => {
            if (e.target.closest('.google-btn')) {
                e.preventDefault();
                this.handleGoogleButtonClick(e.target.closest('.google-btn'));
            }
        });

        // Handle page visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                this.refreshGoogleAuth();
            }
        });
    }

    async handleGoogleButtonClick(button) {
        console.log('🔄 Google button clicked');
        
        // STRICT: Check Client ID configuration FIRST
        if (this.clientId === 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com') {
            this.showMessage('⚠️ Google Client ID not configured! Please follow the setup instructions in GOOGLE_OAUTH_SETUP.md to use real Google accounts.', 'error');
            return; // Exit completely - no further processing
        }
        
        if (!this.isInitialized) {
            this.showMessage('Google Sign-In is still loading. Please wait...', 'info');
            return;
        }

        try {
            // Add loading state to button
            this.setButtonLoading(button, true);
            
            // Check if we're in login or register context
            const isRegisterForm = button.closest('#registerForm') !== null;
            const action = isRegisterForm ? 'register' : 'login';
            
            console.log(`🔄 Initiating Google ${action}...`);
            
            // ONLY use real Google OAuth (no demo mode)
            await this.initiateRealGoogleAuth(action);
            
        } catch (error) {
            console.error('❌ Google authentication error:', error);
            this.handleGoogleError(error);
        } finally {
            this.setButtonLoading(button, false);
        }
    }

    async initiateRealGoogleAuth(action = 'login') {
        console.log('🔄 Starting real Google OAuth flow...');
        
        try {
            // Check if client ID is properly configured
            if (this.clientId === 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com') {
                throw new Error('Google Client ID not configured. Please follow the setup instructions.');
            }
            
            this.showMessage('Opening Google Sign-In...', 'info');
            
            // Store the action for callback
            this.pendingAction = action;
            
            // Trigger Google One Tap or popup
            google.accounts.id.prompt((notification) => {
                if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                    // If One Tap fails, try popup method
                    this.showGooglePopup();
                }
            });
            
        } catch (error) {
            console.error('❌ Real Google OAuth error:', error);
            throw error;
        }
    }
    
    showGooglePopup() {
        try {
            // Alternative popup method for Google Sign-In
            google.accounts.oauth2.initTokenClient({
                client_id: this.clientId,
                scope: 'email profile',
                callback: (response) => {
                    if (response.access_token) {
                        this.fetchGoogleUserInfo(response.access_token);
                    } else {
                        throw new Error('No access token received');
                    }
                }
            }).requestAccessToken();
            
        } catch (error) {
            console.error('❌ Google popup error:', error);
            this.handleGoogleError(error);
        }
    }
    
    async fetchGoogleUserInfo(accessToken) {
        try {
            console.log('🔄 Fetching Google user info...');
            
            const response = await fetch(`https://www.googleapis.com/oauth2/v2/userinfo?access_token=${accessToken}`);
            
            if (!response.ok) {
                throw new Error('Failed to fetch user info from Google');
            }
            
            const googleUser = await response.json();
            console.log('✅ Google user info received:', googleUser);
            
            // Process the real Google user data
            await this.processGoogleAuth(googleUser, this.pendingAction || 'login');
            
        } catch (error) {
            console.error('❌ Error fetching Google user info:', error);
            this.handleGoogleError(error);
        }
    }

    async processGoogleAuth(googleUser, action = 'login') {
        try {
            console.log('🔄 Processing Google authentication...', googleUser);
            
            if (!window.userAuth) {
                throw new Error('User authentication system not available');
            }

            // Check if user already exists
            const existingUser = this.findExistingGoogleUser(googleUser.email);
            
            if (action === 'login') {
                if (existingUser) {
                    // Log in existing user
                    this.loginExistingGoogleUser(existingUser);
                } else {
                    // Auto-create account for new Google users
                    console.log('🆕 New Google user detected, creating account automatically...');
                    this.showMessage('Creating your account with Google...', 'info');
                    await this.createGoogleUser(googleUser);
                }
            } else if (action === 'register') {
                if (existingUser) {
                    // Account already exists - log them in instead
                    this.showMessage('Account already exists with this Google email. Logging you in...', 'info');
                    this.loginExistingGoogleUser(existingUser);
                } else {
                    // Create new account
                    await this.createGoogleUser(googleUser);
                }
            }
            
        } catch (error) {
            console.error('❌ Error processing Google authentication:', error);
            this.handleGoogleError(error);
        }
    }

    findExistingGoogleUser(email) {
        const users = JSON.parse(localStorage.getItem('techblog_users') || '[]');
        return users.find(user => 
            user.email === email || 
            (user.googleId && user.email === email) ||
            (user.authProviders && user.authProviders.includes('google'))
        );
    }

    loginExistingGoogleUser(user) {
        console.log('🔄 Logging in existing Google user...');
        
        // Update user's last login
        user.lastLogin = new Date().toISOString();
        user.authProviders = user.authProviders || [];
        if (!user.authProviders.includes('google')) {
            user.authProviders.push('google');
        }
        
        // Update user in storage
        const users = JSON.parse(localStorage.getItem('techblog_users') || '[]');
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex] = user;
            localStorage.setItem('techblog_users', JSON.stringify(users));
        }
        
        // Set current user in auth system
        window.userAuth.currentUser = user;
        window.userAuth.saveSession(user);
        window.userAuth.updateUIForLoggedInUser();
        
        this.showMessage(`Welcome back, ${user.fullName}! You're now logged in with Google.`, 'success');
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html?login=success&user=' + encodeURIComponent(user.username);
        }, 2000);
    }

    async createGoogleUser(googleUser) {
        console.log('🔄 Creating new Google user account...');
        
        try {
            // Generate username from email
            const username = this.generateUsername(googleUser.email, googleUser.name);
            
            // Create user data
            const newUser = {
                id: 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                username: username,
                email: googleUser.email,
                fullName: googleUser.name,
                firstName: googleUser.given_name,
                lastName: googleUser.family_name,
                avatar: googleUser.picture || window.userAuth.getDefaultAvatar(),
                joinDate: new Date().toISOString(),
                lastLogin: new Date().toISOString(),
                emailVerified: googleUser.verified_email || true,
                authProviders: ['google'],
                googleId: googleUser.id,
                preferences: window.userAuth.getDefaultPreferences(),
                profile: {
                    bio: '',
                    interests: [],
                    socialLinks: {},
                    isPublic: true
                },
                stats: {
                    articlesRead: 0,
                    bookmarks: [],
                    readingHistory: [],
                    preferences: {}
                }
            };
            
            // Save to storage
            const users = JSON.parse(localStorage.getItem('techblog_users') || '[]');
            users.push(newUser);
            localStorage.setItem('techblog_users', JSON.stringify(users));
            
            // Set current user
            window.userAuth.currentUser = newUser;
            window.userAuth.saveSession(newUser);
            window.userAuth.updateUIForLoggedInUser();
            
            this.showMessage(`Welcome to TechBlog, ${newUser.fullName}! Your account has been created successfully.`, 'success');
            
            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'index.html?register=success&user=' + encodeURIComponent(newUser.username);
            }, 2000);
            
        } catch (error) {
            console.error('❌ Error creating Google user:', error);
            throw error;
        }
    }

    generateUsername(email, name) {
        // Generate a unique username
        const baseUsername = (name.replace(/\s+/g, '').toLowerCase() || email.split('@')[0]).substring(0, 15);
        const users = JSON.parse(localStorage.getItem('techblog_users') || '[]');
        
        let username = baseUsername;
        let counter = 1;
        
        while (users.find(user => user.username === username)) {
            username = baseUsername + counter;
            counter++;
        }
        
        return username;
    }

    handleGoogleResponse(response) {
        console.log('🔄 Google OAuth response received');
        
        try {
            if (response.credential) {
                // JWT token received from Google One Tap
                const userData = this.decodeGoogleToken(response.credential);
                console.log('✅ Decoded Google user data:', userData);
                this.processGoogleAuth(userData, this.pendingAction || 'login');
            } else {
                throw new Error('No credential received from Google');
            }
            
        } catch (error) {
            console.error('❌ Error handling Google response:', error);
            this.handleGoogleError(error);
        }
    }

    decodeGoogleToken(token) {
        try {
            // Decode JWT token from Google
            const parts = token.split('.');
            if (parts.length !== 3) {
                throw new Error('Invalid JWT token format');
            }
            
            const payload = parts[1];
            // Add padding if needed
            const paddedPayload = payload + '='.repeat((4 - payload.length % 4) % 4);
            const decoded = JSON.parse(atob(paddedPayload));
            
            // Validate token
            const now = Math.floor(Date.now() / 1000);
            if (decoded.exp < now) {
                throw new Error('Google token has expired');
            }
            
            if (decoded.iss !== 'accounts.google.com' && decoded.iss !== 'https://accounts.google.com') {
                throw new Error('Invalid token issuer');
            }
            
            // Return standardized user data
            return {
                id: decoded.sub,
                email: decoded.email,
                name: decoded.name,
                given_name: decoded.given_name,
                family_name: decoded.family_name,
                picture: decoded.picture,
                verified_email: decoded.email_verified || true,
                locale: decoded.locale || 'en'
            };
            
        } catch (error) {
            console.error('❌ Error decoding Google token:', error);
            throw new Error('Failed to decode Google authentication token');
        }
    }

    refreshGoogleAuth() {
        // Refresh Google authentication state
        if (this.isInitialized && google.accounts) {
            try {
                google.accounts.id.prompt();
            } catch (error) {
                console.warn('⚠️ Could not refresh Google auth:', error);
            }
        }
    }

    handleGoogleError(error) {
        console.error('❌ Google authentication error:', error);
        
        let errorMessage = 'Google Sign-In failed. ';
        
        if (error.message) {
            if (error.message.includes('Client ID not configured')) {
                errorMessage = '🔧 Setup Required: Google Client ID is not configured. Please follow the setup guide in GOOGLE_OAUTH_SETUP.md to enable real Google authentication.';
            } else if (error.message.includes('popup_blocked')) {
                errorMessage += 'Please allow popups for this site and try again.';
            } else if (error.message.includes('network')) {
                errorMessage += 'Please check your internet connection and try again.';
            } else {
                errorMessage += 'Please try again or use email/password login.';
            }
        } else {
            errorMessage += 'Please try again or use email/password login.';
        }
        
        this.showMessage(errorMessage, 'error');
    }

    setButtonLoading(button, isLoading) {
        if (isLoading) {
            button.classList.add('loading');
            button.disabled = true;
            
            const span = button.querySelector('span');
            if (span) {
                span.dataset.originalText = span.textContent;
                span.textContent = 'Connecting...';
            }
            
            const icon = button.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-spinner fa-spin';
            }
        } else {
            button.classList.remove('loading');
            button.disabled = false;
            
            const span = button.querySelector('span');
            if (span && span.dataset.originalText) {
                span.textContent = span.dataset.originalText;
                delete span.dataset.originalText;
            }
            
            const icon = button.querySelector('i');
            if (icon) {
                icon.className = 'fab fa-google';
            }
        }
    }

    showMessage(message, type = 'info') {
        // Use the existing login page message system
        if (window.loginPage && typeof window.loginPage.showMessage === 'function') {
            window.loginPage.showMessage(message, type);
        } else {
            // Fallback to console and alert
            console.log(`${type.toUpperCase()}: ${message}`);
            if (type === 'error') {
                alert(message);
            }
        }
    }

    // Public methods for external use
    isReady() {
        return this.isInitialized && this.isGoogleApiLoaded;
    }

    getCurrentGoogleUser() {
        return this.currentGoogleUser;
    }

    disconnect() {
        if (this.isInitialized && google.accounts) {
            try {
                google.accounts.id.disableAutoSelect();
                this.currentGoogleUser = null;
                console.log('✅ Google account disconnected');
            } catch (error) {
                console.error('❌ Error disconnecting Google account:', error);
            }
        }
    }
}

// Initialize Google Auth Handler when DOM is ready
let googleAuthHandler;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        googleAuthHandler = new GoogleAuthHandler();
        window.googleAuth = googleAuthHandler;
    });
} else {
    googleAuthHandler = new GoogleAuthHandler();
    window.googleAuth = googleAuthHandler;
}

// Export for external use
window.GoogleAuthHandler = GoogleAuthHandler;

console.log('🔐 Google Authentication Handler loaded successfully');
