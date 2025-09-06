/**
 * TechBlog User Dashboard System
 * Manages the user dashboard interface and functionality
 */

class UserDashboard {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        this.loadTheme();
        this.setupEventListeners();
        this.loadUserSession();
        console.log('User Dashboard initialized');
    }

    loadUserSession() {
        // Wait for auth system to be ready
        if (window.userAuth && window.userAuth.getCurrentUser()) {
            this.currentUser = window.userAuth.getCurrentUser();
            this.showDashboard();
        } else {
            setTimeout(() => this.loadUserSession(), 100);
        }
    }

    setupEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            // Login button - redirect to login page
            document.getElementById('dashboardLoginBtn')?.addEventListener('click', () => {
                window.location.href = 'login.html';
            });

            // Edit profile
            document.getElementById('editProfileBtn')?.addEventListener('click', () => {
                if (window.userProfileManager) {
                    window.userProfileManager.openProfileModal();
                }
            });

            // View history
            document.getElementById('viewHistoryBtn')?.addEventListener('click', () => {
                if (window.readingHistoryManager) {
                    window.readingHistoryManager.showReadingHistory();
                }
            });

            // View bookmarks
            document.getElementById('viewBookmarksBtn')?.addEventListener('click', () => {
                if (window.readingHistoryManager) {
                    window.readingHistoryManager.showBookmarks();
                }
            });

            // Logout button
            document.getElementById('logoutBtn')?.addEventListener('click', () => {
                this.handleLogout();
            });

            // Theme toggle
            document.getElementById('themeToggle')?.addEventListener('click', () => {
                this.toggleTheme();
            });

            // Listen for auth state changes
            document.addEventListener('userLoggedIn', () => {
                this.currentUser = window.userAuth.getCurrentUser();
                this.showDashboard();
            });

            document.addEventListener('userLoggedOut', () => {
                this.currentUser = null;
                this.hideDashboard();
            });
        });
    }

    showDashboard() {
        document.getElementById('authRequiredMessage').style.display = 'none';
        document.getElementById('dashboardContent').style.display = 'block';
        this.loadDashboardData();
    }

    hideDashboard() {
        document.getElementById('authRequiredMessage').style.display = 'block';
        document.getElementById('dashboardContent').style.display = 'none';
    }

    loadDashboardData() {
        if (!this.currentUser) return;

        // Load profile info
        document.getElementById('dashboardUserName').textContent = this.currentUser.fullName || this.currentUser.username;
        document.getElementById('dashboardUserEmail').textContent = this.currentUser.email;
        document.getElementById('dashboardAvatar').src = this.currentUser.avatar;

        // Load statistics
        const stats = window.readingHistoryManager?.getReadingStats() || {};
        document.getElementById('totalArticlesRead').textContent = stats.totalArticlesRead || 0;
        document.getElementById('totalBookmarks').textContent = window.readingHistoryManager?.getBookmarks().length || 0;
    }

    handleLogout() {
        try {
            // Show confirmation dialog
            const confirmLogout = confirm('Are you sure you want to logout?');
            
            if (!confirmLogout) {
                return;
            }

            // Add loading state to logout button
            const logoutBtn = document.getElementById('logoutBtn');
            if (logoutBtn) {
                logoutBtn.disabled = true;
                logoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Logging out...</span>';
            }

            // Perform logout
            if (window.userAuth && typeof window.userAuth.logout === 'function') {
                window.userAuth.logout();
                
                // Clear any additional data
                this.clearDashboardData();
                
                // Show success message
                this.showLogoutMessage('Logged out successfully!');
                
                // Redirect to home page after a brief delay
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                console.error('Auth system not available');
                this.showLogoutMessage('Logout failed. Please try again.', 'error');
                
                // Reset button state
                if (logoutBtn) {
                    logoutBtn.disabled = false;
                    logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i><span>Logout</span>';
                }
            }
        } catch (error) {
            console.error('Error during logout:', error);
            this.showLogoutMessage('An error occurred during logout.', 'error');
            
            // Reset button state
            const logoutBtn = document.getElementById('logoutBtn');
            if (logoutBtn) {
                logoutBtn.disabled = false;
                logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i><span>Logout</span>';
            }
        }
    }

    clearDashboardData() {
        // Clear displayed user data
        document.getElementById('dashboardUserName').textContent = 'Loading...';
        document.getElementById('dashboardUserEmail').textContent = 'Loading...';
        document.getElementById('dashboardAvatar').src = '';
        document.getElementById('totalArticlesRead').textContent = '0';
        document.getElementById('totalBookmarks').textContent = '0';
        
        // Reset current user
        this.currentUser = null;
    }

    showLogoutMessage(message, type = 'success') {
        // Create or get message element
        let messageEl = document.getElementById('dashboardMessage');
        if (!messageEl) {
            messageEl = document.createElement('div');
            messageEl.id = 'dashboardMessage';
            messageEl.className = 'dashboard-message';
            
            // Insert at the top of dashboard content
            const dashboardContent = document.getElementById('dashboardContent');
            if (dashboardContent) {
                dashboardContent.insertBefore(messageEl, dashboardContent.firstChild);
            }
        }
        
        messageEl.textContent = message;
        messageEl.className = `dashboard-message ${type}`;
        messageEl.style.display = 'block';
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            if (messageEl) {
                messageEl.style.display = 'none';
            }
        }, 3000);
    }

    toggleTheme() {
        try {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Update theme toggle icon
            const themeToggle = document.getElementById('themeToggle');
            if (themeToggle) {
                const icon = themeToggle.querySelector('i');
                if (icon) {
                    icon.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
                }
            }
            
            console.log('Theme changed to:', newTheme);
        } catch (error) {
            console.error('Error toggling theme:', error);
        }
    }

    loadTheme() {
        try {
            const savedTheme = localStorage.getItem('theme') || 'dark';
            document.documentElement.setAttribute('data-theme', savedTheme);
            
            // Update theme toggle icon
            const themeToggle = document.getElementById('themeToggle');
            if (themeToggle) {
                const icon = themeToggle.querySelector('i');
                if (icon) {
                    icon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
                }
            }
            
            console.log('Theme loaded:', savedTheme);
        } catch (error) {
            console.error('Error loading theme:', error);
        }
    }
}

// Initialize dashboard
window.UserDashboard = UserDashboard;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.userDashboard = new UserDashboard();
    });
} else {
    window.userDashboard = new UserDashboard();
}

console.log('User Dashboard System loaded successfully');