/**
 * Google OAuth Setup Guide and Demo Mode
 * This file provides instructions and demo functionality for Google authentication
 */

// Google OAuth Setup Instructions
console.log(`
🔐 GOOGLE OAUTH REAL AUTHENTICATION SETUP
==========================================

Status: REAL OAUTH MODE (Ready for Google accounts)

📋 SETUP REQUIRED:

1. 🌐 GET GOOGLE CLIENT ID:
   - Go to: https://console.cloud.google.com/
   - Create project → APIs & Services → Credentials
   - Create OAuth 2.0 Client ID for Web Application
   - Add your domain to authorized origins

2. 🔧 UPDATE YOUR CODE:
   - File: google-auth-handler.js
   - Replace: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com'
   - With: 'your-actual-client-id.apps.googleusercontent.com'
   
   - File: login.html
   - Update meta tag with your Client ID

3. 🚀 DEPLOY WITH HTTPS:
   - Google OAuth requires HTTPS in production
   - Test locally with http://localhost:8080
   - Deploy to https://yourdomain.com

4. ✅ VERIFY SETUP:
   - Google button should work with real accounts
   - Users can sign in with their Gmail accounts
   - Profile pictures and data imported automatically

📖 See GOOGLE_OAUTH_SETUP.md for detailed instructions!

⚠️  Important: Replace placeholder Client ID before testing!
`);

if (typeof window !== 'undefined' && window.location) {
    console.log(`🌐 Current URL: ${window.location.origin}`);
    console.log(`📝 Add this to Google Console authorized origins: ${window.location.origin}`);
}

// Demo Configuration - Set to FALSE for real Google OAuth
const DEMO_CONFIG = {
    enabled: false, // DISABLED - Using real Google OAuth
    simulateNetworkDelay: false,
    delayMs: 1500,
    successRate: 0.95,
    mockUsers: [] // No mock users - using real Google accounts
};

// Enhanced Demo Mode Handler (Disabled for Real OAuth)
class GoogleAuthDemo {
    constructor() {
        this.config = DEMO_CONFIG;
        if (this.config.enabled) {
            this.init();
        } else {
            console.log('🔐 Real Google OAuth Mode - Demo features disabled');
        }
    }

    init() {
        console.log('🎭 Google Auth Demo Mode Active');
        this.setupDemoFeatures();
    }

    setupDemoFeatures() {
        // Add demo indicator to page
        this.addDemoIndicator();
        
        // Override console methods for better demo experience
        this.enhanceConsoleOutput();
        
        // Setup demo user selector (for testing)
        this.setupDemoUserSelector();
    }

    addDemoIndicator() {
        // Add a subtle indicator that this is demo mode
        const indicator = document.createElement('div');
        indicator.innerHTML = `
            <div style="
                position: fixed;
                top: 10px;
                left: 10px;
                background: rgba(255, 193, 7, 0.9);
                color: #000;
                padding: 0.5rem 1rem;
                border-radius: 20px;
                font-size: 0.8rem;
                font-weight: 600;
                z-index: 10001;
                box-shadow: 0 2px 10px rgba(0,0,0,0.2);
                backdrop-filter: blur(10px);
            ">
                🎭 DEMO MODE
            </div>
        `;
        document.body.appendChild(indicator);

        // Auto-hide after 5 seconds
        setTimeout(() => {
            indicator.style.opacity = '0.3';
        }, 5000);
    }

    enhanceConsoleOutput() {
        // Add emoji and styling to console outputs for better demo experience
        const originalLog = console.log;
        console.log = function(...args) {
            if (typeof args[0] === 'string' && args[0].includes('Google')) {
                originalLog('🔐', ...args);
            } else {
                originalLog(...args);
            }
        };
    }

    setupDemoUserSelector() {
        // This could be used to test different user scenarios
        window.demoSelectUser = (index = 0) => {
            if (this.config.mockUsers[index]) {
                return this.config.mockUsers[index];
            }
            return this.config.mockUsers[0];
        };
    }

    getRandomDemoUser() {
        const randomIndex = Math.floor(Math.random() * this.config.mockUsers.length);
        return this.config.mockUsers[randomIndex];
    }

    simulateNetworkCall(successCallback, errorCallback) {
        if (!this.config.simulateNetworkDelay) {
            successCallback();
            return;
        }

        setTimeout(() => {
            // Simulate occasional failures for testing
            if (Math.random() < this.config.successRate) {
                successCallback();
            } else {
                errorCallback(new Error('Simulated network error for testing'));
            }
        }, this.config.delayMs);
    }
}

// Production Setup Validator
class GoogleAuthValidator {
    static validateSetup() {
        const issues = [];
        const warnings = [];
        
        // Check if client ID is configured
        if (window.googleAuth && window.googleAuth.clientId === 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com') {
            issues.push('❌ Google Client ID not configured - Please update with your real Client ID');
            issues.push('📝 See GOOGLE_OAUTH_SETUP.md for setup instructions');
        } else if (window.googleAuth) {
            console.log('✅ Google Client ID configured:', window.googleAuth.clientId.substring(0, 20) + '...');
        }
        
        // Check if HTTPS is used in production
        if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
            warnings.push('⚠️ HTTPS required for production Google OAuth');
        }
        
        // Check if Google API is loaded
        if (typeof google === 'undefined') {
            issues.push('❌ Google API not loaded - Check internet connection');
        } else {
            console.log('✅ Google API loaded successfully');
        }
        
        // Check for required meta tags
        const metaTag = document.querySelector('meta[name="google-signin-client_id"]');
        if (!metaTag) {
            warnings.push('⚠️ Google Sign-In meta tag missing');
        } else if (metaTag.content === 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com') {
            issues.push('❌ Meta tag Client ID not updated');
        }
        
        // Check current domain
        const currentOrigin = window.location.origin;
        console.log('🌐 Current origin:', currentOrigin);
        console.log('📝 Add this to Google Console authorized origins:', currentOrigin);
        
        if (issues.length > 0) {
            console.group('🔴 Google OAuth Setup Issues (Must Fix)');
            issues.forEach(issue => console.error(issue));
            console.groupEnd();
        }
        
        if (warnings.length > 0) {
            console.group('🟡 Google OAuth Setup Warnings');
            warnings.forEach(warning => console.warn(warning));
            console.groupEnd();
        }
        
        if (issues.length === 0 && warnings.length === 0) {
            console.log('✅ Google OAuth setup validation passed - Ready for real authentication!');
        }
        
        return { issues, warnings };
    }
}

// Initialize real OAuth mode (demo disabled)
if (DEMO_CONFIG.enabled) {
    const demoHandler = new GoogleAuthDemo();
    window.googleAuthDemo = demoHandler;
} else {
    console.log('🔐 Google OAuth Real Mode Active - No demo features loaded');
}

// Run validation on page load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const validation = GoogleAuthValidator.validateSetup();
        
        if (validation.issues.length > 0) {
            console.log('📖 Please check GOOGLE_OAUTH_SETUP.md for detailed setup instructions');
        }
    }, 1000);
});

// Export for external use
window.GoogleAuthValidator = GoogleAuthValidator;
window.GOOGLE_DEMO_CONFIG = DEMO_CONFIG;