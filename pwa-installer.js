// Enhanced PWA Installation and Push Notifications
class PWAInstaller {
    constructor() {
        this.deferredPrompt = null;
        this.isInstalled = false;
        this.isSubscribed = false;
        this.serviceWorkerReady = false;
        
        this.config = {
            vapidKey: 'your-vapid-key-here', // Replace with actual VAPID key
            notificationPermission: 'default'
        };
        
        this.init();
    }

    async init() {
        console.log('📱 PWA Installer initializing...');
        
        await this.checkInstallStatus();
        this.setupInstallPrompt();
        this.setupServiceWorker();
        this.setupPushNotifications();
        this.createInstallUI();
        this.setupPeriodicSync();
        
        console.log('✅ PWA features ready');
    }

    async checkInstallStatus() {
        // Check if app is already installed
        if (window.navigator.standalone === true) {
            this.isInstalled = true;
        }
        
        // Check for PWA display mode
        if (window.matchMedia('(display-mode: standalone)').matches) {
            this.isInstalled = true;
        }
        
        // Check for Chrome PWA
        if (window.chrome && window.chrome.app && window.chrome.app.isInstalled) {
            this.isInstalled = true;
        }
    }

    setupInstallPrompt() {
        window.addEventListener('beforeinstallprompt', (e) => {
            console.log('💾 Install prompt available');
            e.preventDefault();
            this.deferredPrompt = e;
            this.showInstallButton();
        });

        window.addEventListener('appinstalled', () => {
            console.log('✅ PWA installed successfully');
            this.isInstalled = true;
            this.hideInstallButton();
            this.showInstallSuccessMessage();
            this.trackInstallEvent();
        });
    }

    async setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('/sw.js');
                console.log('🔧 Service Worker registered:', registration);
                
                this.serviceWorkerReady = true;
                
                // Listen for updates
                registration.addEventListener('updatefound', () => {
                    this.handleServiceWorkerUpdate(registration);
                });
                
                // Check for existing registration
                if (registration.active) {
                    this.setupUpdateCheck();
                }
                
            } catch (error) {
                console.error('❌ Service Worker registration failed:', error);
            }
        }
    }

    handleServiceWorkerUpdate(registration) {
        const newWorker = registration.installing;
        
        newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                this.showUpdateAvailableNotification();
            }
        });
    }

    setupUpdateCheck() {
        // Check for updates every hour
        setInterval(() => {
            if (this.serviceWorkerReady) {
                navigator.serviceWorker.getRegistration().then(registration => {
                    if (registration) {
                        registration.update();
                    }
                });
            }
        }, 3600000); // 1 hour
    }

    async setupPushNotifications() {
        if (!('PushManager' in window)) {
            console.warn('Push notifications not supported');
            return;
        }

        if (!this.serviceWorkerReady) {
            // Wait for service worker to be ready
            setTimeout(() => this.setupPushNotifications(), 1000);
            return;
        }

        try {
            const registration = await navigator.serviceWorker.getRegistration();
            if (registration) {
                const subscription = await registration.pushManager.getSubscription();
                this.isSubscribed = !!subscription;
                
                if (subscription) {
                    console.log('🔔 Already subscribed to push notifications');
                }
            }
        } catch (error) {
            console.error('❌ Push notification setup failed:', error);
        }
    }

    createInstallUI() {
        const installContainer = document.createElement('div');
        installContainer.className = 'pwa-install-container';
        installContainer.innerHTML = `
            <div class="pwa-install-banner" id="pwaInstallBanner" style="display: none;">
                <div class="install-content">
                    <div class="install-icon">
                        <i class="fas fa-download" aria-hidden="true"></i>
                    </div>
                    <div class="install-text">
                        <h4>Install TechBlog</h4>
                        <p>Get quick access and offline reading</p>
                    </div>
                    <div class="install-actions">
                        <button class="install-btn" id="installBtn" aria-label="Install TechBlog app">
                            Install App
                        </button>
                        <button class="install-close" id="installClose" aria-label="Close install prompt">
                            <i class="fas fa-times" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </div>
            
            <div class="pwa-features-modal" id="pwaFeaturesModal" style="display: none;">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>App Features</h3>
                        <button class="modal-close" id="featuresModalClose" aria-label="Close features modal">
                            <i class="fas fa-times" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="feature-list">
                            <div class="feature-item">
                                <i class="fas fa-wifi-slash" aria-hidden="true"></i>
                                <div>
                                    <h4>Offline Reading</h4>
                                    <p>Read articles even without internet connection</p>
                                </div>
                            </div>
                            <div class="feature-item">
                                <i class="fas fa-bolt" aria-hidden="true"></i>
                                <div>
                                    <h4>Fast Loading</h4>
                                    <p>Lightning-fast performance with caching</p>
                                </div>
                            </div>
                            <div class="feature-item">
                                <i class="fas fa-bell" aria-hidden="true"></i>
                                <div>
                                    <h4>Push Notifications</h4>
                                    <p>Get notified about new articles</p>
                                </div>
                            </div>
                            <div class="feature-item">
                                <i class="fas fa-home" aria-hidden="true"></i>
                                <div>
                                    <h4>Home Screen Access</h4>
                                    <p>Quick access from your device's home screen</p>
                                </div>
                            </div>
                        </div>
                        <div class="modal-actions">
                            <button class="btn btn-primary" id="installFromModal">
                                Install Now
                            </button>
                            <button class="notification-btn" id="enableNotifications">
                                Enable Notifications
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="update-notification" id="updateNotification" style="display: none;">
                <div class="notification-content">
                    <i class="fas fa-sync-alt" aria-hidden="true"></i>
                    <span>New version available!</span>
                    <button class="update-btn" id="updateBtn">Update</button>
                    <button class="notification-close" id="updateClose" aria-label="Close update notification">
                        <i class="fas fa-times" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(installContainer);
        this.setupInstallEvents();
    }

    setupInstallEvents() {
        const installBtn = document.getElementById('installBtn');
        const installClose = document.getElementById('installClose');
        const installFromModal = document.getElementById('installFromModal');
        const enableNotifications = document.getElementById('enableNotifications');
        const updateBtn = document.getElementById('updateBtn');
        const updateClose = document.getElementById('updateClose');

        if (installBtn) {
            installBtn.addEventListener('click', () => {
                this.showFeaturesModal();
            });
        }

        if (installClose) {
            installClose.addEventListener('click', () => {
                this.hideInstallButton();
            });
        }

        if (installFromModal) {
            installFromModal.addEventListener('click', () => {
                this.installApp();
            });
        }

        if (enableNotifications) {
            enableNotifications.addEventListener('click', () => {
                this.requestNotificationPermission();
            });
        }

        if (updateBtn) {
            updateBtn.addEventListener('click', () => {
                this.updateApp();
            });
        }

        if (updateClose) {
            updateClose.addEventListener('click', () => {
                this.hideUpdateNotification();
            });
        }

        // Close modal when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('pwa-features-modal')) {
                this.hideFeaturesModal();
            }
        });
    }

    showInstallButton() {
        if (this.isInstalled) return;
        
        const banner = document.getElementById('pwaInstallBanner');
        if (banner) {
            banner.style.display = 'block';
            
            // Auto-hide after 10 seconds
            setTimeout(() => {
                if (banner.style.display === 'block') {
                    this.hideInstallButton();
                }
            }, 10000);
        }
    }

    hideInstallButton() {
        const banner = document.getElementById('pwaInstallBanner');
        if (banner) {
            banner.style.display = 'none';
        }
    }

    showFeaturesModal() {
        const modal = document.getElementById('pwaFeaturesModal');
        if (modal) {
            modal.style.display = 'flex';
            
            // Focus management
            const closeBtn = modal.querySelector('.modal-close');
            if (closeBtn) closeBtn.focus();
        }
    }

    hideFeaturesModal() {
        const modal = document.getElementById('pwaFeaturesModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    async installApp() {
        if (!this.deferredPrompt) {
            console.warn('No install prompt available');
            return;
        }

        try {
            this.deferredPrompt.prompt();
            const choiceResult = await this.deferredPrompt.userChoice;
            
            if (choiceResult.outcome === 'accepted') {
                console.log('✅ User accepted the install prompt');
                this.trackInstallEvent('accepted');
            } else {
                console.log('❌ User dismissed the install prompt');
                this.trackInstallEvent('dismissed');
            }
            
            this.deferredPrompt = null;
            this.hideFeaturesModal();
            
        } catch (error) {
            console.error('❌ Install failed:', error);
        }
    }

    async requestNotificationPermission() {
        if (!('Notification' in window)) {
            console.warn('Notifications not supported');
            return;
        }

        try {
            const permission = await Notification.requestPermission();
            this.config.notificationPermission = permission;
            
            if (permission === 'granted') {
                console.log('🔔 Notification permission granted');
                await this.subscribeToPush();
                this.showNotificationSuccess();
            } else {
                console.log('❌ Notification permission denied');
                this.showNotificationDenied();
            }
            
        } catch (error) {
            console.error('❌ Notification permission failed:', error);
        }
    }

    async subscribeToPush() {
        if (!this.serviceWorkerReady) return;

        try {
            const registration = await navigator.serviceWorker.getRegistration();
            if (!registration) return;

            const subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: this.urlBase64ToUint8Array(this.config.vapidKey)
            });

            console.log('🔔 Push subscription successful');
            this.isSubscribed = true;
            
            // Send subscription to server
            await this.sendSubscriptionToServer(subscription);
            
        } catch (error) {
            console.error('❌ Push subscription failed:', error);
        }
    }

    async sendSubscriptionToServer(subscription) {
        // In a real app, you would send this to your server
        console.log('📤 Sending subscription to server:', subscription);
        
        // Store locally for demo
        localStorage.setItem('techblog_push_subscription', JSON.stringify(subscription));
    }

    urlBase64ToUint8Array(base64String) {
        const padding = '='.repeat((4 - base64String.length % 4) % 4);
        const base64 = (base64String + padding)
            .replace(/-/g, '+')
            .replace(/_/g, '/');

        const rawData = window.atob(base64);
        const outputArray = new Uint8Array(rawData.length);

        for (let i = 0; i < rawData.length; ++i) {
            outputArray[i] = rawData.charCodeAt(i);
        }
        return outputArray;
    }

    setupPeriodicSync() {
        if (!('serviceWorker' in navigator) || !('sync' in window.ServiceWorkerRegistration.prototype)) {
            console.warn('Background sync not supported');
            return;
        }

        // Register for background sync
        navigator.serviceWorker.ready.then(registration => {
            return registration.sync.register('background-sync');
        }).catch(error => {
            console.warn('Background sync registration failed:', error);
        });
    }

    showUpdateAvailableNotification() {
        const notification = document.getElementById('updateNotification');
        if (notification) {
            notification.style.display = 'block';
            
            // Auto-hide after 30 seconds
            setTimeout(() => {
                this.hideUpdateNotification();
            }, 30000);
        }
    }

    hideUpdateNotification() {
        const notification = document.getElementById('updateNotification');
        if (notification) {
            notification.style.display = 'none';
        }
    }

    async updateApp() {
        try {
            const registration = await navigator.serviceWorker.getRegistration();
            if (registration && registration.waiting) {
                registration.waiting.postMessage({ type: 'SKIP_WAITING' });
                window.location.reload();
            }
        } catch (error) {
            console.error('❌ App update failed:', error);
        }
    }

    showInstallSuccessMessage() {
        if (window.AccessibilityEnhancer) {
            window.AccessibilityEnhancer.announce('TechBlog app installed successfully');
        }
        
        // Show success toast
        this.showToast('App installed successfully! 🎉', 'success');
    }

    showNotificationSuccess() {
        if (window.AccessibilityEnhancer) {
            window.AccessibilityEnhancer.announce('Notifications enabled successfully');
        }
        
        this.showToast('Notifications enabled! 🔔', 'success');
    }

    showNotificationDenied() {
        this.showToast('Notifications were blocked. You can enable them in browser settings.', 'warning');
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <span>${message}</span>
                <button class="toast-close" aria-label="Close notification">
                    <i class="fas fa-times" aria-hidden="true"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        // Show toast
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        // Auto-hide
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentElement) {
                    toast.remove();
                }
            }, 300);
        }, 5000);
        
        // Close button
        const closeBtn = toast.querySelector('.toast-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                toast.classList.remove('show');
                setTimeout(() => {
                    if (toast.parentElement) {
                        toast.remove();
                    }
                }, 300);
            });
        }
    }

    trackInstallEvent(outcome = 'unknown') {
        // Track install events for analytics
        if (window.trackEvent) {
            window.trackEvent('pwa_install', {
                outcome: outcome,
                timestamp: Date.now(),
                userAgent: navigator.userAgent
            });
        }
        
        console.log(`📊 PWA install tracked: ${outcome}`);
    }

    // Public API
    getInstallStatus() {
        return {
            isInstalled: this.isInstalled,
            isSubscribed: this.isSubscribed,
            serviceWorkerReady: this.serviceWorkerReady,
            canInstall: !!this.deferredPrompt
        };
    }

    async checkForUpdates() {
        if (this.serviceWorkerReady) {
            const registration = await navigator.serviceWorker.getRegistration();
            if (registration) {
                await registration.update();
            }
        }
    }
}

// Initialize PWA installer
const pwaInstaller = new PWAInstaller();
window.PWAInstaller = pwaInstaller;

console.log('📱 PWA installer system loaded');