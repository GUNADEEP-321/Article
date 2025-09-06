/**
 * TechBlog User Profile Management System
 * Handles user profile editing, preferences, and personalization
 * Integrates with the authentication system for comprehensive user experience
 */

class UserProfileManager {
    constructor() {
        this.currentUser = null;
        this.profileModal = null;
        this.preferencesModal = null;
        this.init();
    }

    init() {
        this.createProfileUI();
        this.setupEventListeners();
        this.loadUserSession();
        console.log('User Profile Manager initialized');
    }

    loadUserSession() {
        // Wait for auth system to be ready
        if (window.userAuth && window.userAuth.getCurrentUser()) {
            this.currentUser = window.userAuth.getCurrentUser();
        } else {
            // Retry after a short delay
            setTimeout(() => this.loadUserSession(), 100);
        }
    }

    // ==================== PROFILE UI CREATION ====================
    
    createProfileUI() {
        this.createProfileModal();
        this.createPreferencesModal();
    }

    createProfileModal() {
        const profileModal = document.createElement('div');
        profileModal.className = 'profile-modal';
        profileModal.id = 'profileModal';
        profileModal.innerHTML = `
            <div class=\"profile-modal-overlay\">
                <div class=\"profile-modal-content\">
                    <div class=\"profile-modal-header\">
                        <h2>Edit Profile</h2>
                        <button class=\"profile-modal-close\" id=\"closeProfileModal\">
                            <i class=\"fas fa-times\"></i>
                        </button>
                    </div>
                    
                    <div class=\"profile-modal-body\">
                        <!-- Avatar Section -->
                        <div class=\"profile-avatar-section\">
                            <div class=\"current-avatar\">
                                <img src=\"\" alt=\"Current Avatar\" id=\"currentAvatarPreview\">
                                <button class=\"change-avatar-btn\" id=\"changeAvatarBtn\">
                                    <i class=\"fas fa-camera\"></i>
                                </button>
                            </div>
                            <div class=\"avatar-options\" id=\"avatarOptions\" style=\"display: none;\">
                                <h4>Choose an Avatar</h4>
                                <div class=\"avatar-grid\" id=\"avatarGrid\">
                                    <!-- Avatar options will be loaded here -->
                                </div>
                            </div>
                        </div>
                        
                        <!-- Profile Form -->
                        <form class=\"profile-form\" id=\"profileForm\">
                            <div class=\"form-row\">
                                <div class=\"form-group\">
                                    <label for=\"editFullName\">Full Name</label>
                                    <input type=\"text\" id=\"editFullName\" required>
                                </div>
                                <div class=\"form-group\">
                                    <label for=\"editUsername\">Username</label>
                                    <input type=\"text\" id=\"editUsername\" required>
                                </div>
                            </div>
                            
                            <div class=\"form-group\">
                                <label for=\"editEmail\">Email</label>
                                <input type=\"email\" id=\"editEmail\" required>
                            </div>
                            
                            <div class=\"form-group\">
                                <label for=\"editBio\">Bio</label>
                                <textarea id=\"editBio\" rows=\"3\" placeholder=\"Tell us about yourself...\"></textarea>
                            </div>
                            
                            <div class=\"form-group\">
                                <label for=\"editInterests\">Interests (comma-separated)</label>
                                <input type=\"text\" id=\"editInterests\" placeholder=\"e.g., JavaScript, AI, Web Development\">
                            </div>
                            
                            <!-- Social Links -->
                            <div class=\"social-links-section\">
                                <h4>Social Links</h4>
                                <div class=\"form-row\">
                                    <div class=\"form-group\">
                                        <label for=\"editTwitter\">Twitter</label>
                                        <input type=\"url\" id=\"editTwitter\" placeholder=\"https://twitter.com/username\">
                                    </div>
                                    <div class=\"form-group\">
                                        <label for=\"editGithub\">GitHub</label>
                                        <input type=\"url\" id=\"editGithub\" placeholder=\"https://github.com/username\">
                                    </div>
                                </div>
                                <div class=\"form-row\">
                                    <div class=\"form-group\">
                                        <label for=\"editLinkedin\">LinkedIn</label>
                                        <input type=\"url\" id=\"editLinkedin\" placeholder=\"https://linkedin.com/in/username\">
                                    </div>
                                    <div class=\"form-group\">
                                        <label for=\"editWebsite\">Website</label>
                                        <input type=\"url\" id=\"editWebsite\" placeholder=\"https://yourwebsite.com\">
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Privacy Settings -->
                            <div class=\"privacy-settings\">
                                <h4>Privacy Settings</h4>
                                <div class=\"privacy-option\">
                                    <label class=\"switch\">
                                        <input type=\"checkbox\" id=\"profilePublic\">
                                        <span class=\"slider\"></span>
                                    </label>
                                    <div class=\"privacy-info\">
                                        <strong>Public Profile</strong>
                                        <span>Allow others to see your profile and reading activity</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class=\"profile-actions\">
                                <button type=\"button\" class=\"btn btn-secondary\" id=\"cancelProfileEdit\">Cancel</button>
                                <button type=\"submit\" class=\"btn btn-primary\">
                                    <i class=\"fas fa-save\"></i>
                                    <span>Save Changes</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(profileModal);
        this.profileModal = profileModal;
    }

    createPreferencesModal() {
        const preferencesModal = document.createElement('div');
        preferencesModal.className = 'preferences-modal';
        preferencesModal.id = 'preferencesModal';
        preferencesModal.innerHTML = `
            <div class=\"preferences-modal-overlay\">
                <div class=\"preferences-modal-content\">
                    <div class=\"preferences-modal-header\">
                        <h2>User Preferences</h2>
                        <button class=\"preferences-modal-close\" id=\"closePreferencesModal\">
                            <i class=\"fas fa-times\"></i>
                        </button>
                    </div>
                    
                    <div class=\"preferences-modal-body\">
                        <form class=\"preferences-form\" id=\"preferencesForm\">
                            <!-- Appearance Preferences -->
                            <div class=\"preferences-section\">
                                <h3><i class=\"fas fa-palette\"></i> Appearance</h3>
                                
                                <div class=\"preference-group\">
                                    <label>Theme</label>
                                    <div class=\"radio-group\">
                                        <label class=\"radio-option\">
                                            <input type=\"radio\" name=\"theme\" value=\"light\">
                                            <span class=\"radio-custom\"></span>
                                            <div class=\"radio-info\">
                                                <strong>Light</strong>
                                                <span>Bright and clean interface</span>
                                            </div>
                                        </label>
                                        <label class=\"radio-option\">
                                            <input type=\"radio\" name=\"theme\" value=\"dark\">
                                            <span class=\"radio-custom\"></span>
                                            <div class=\"radio-info\">
                                                <strong>Dark</strong>
                                                <span>Easy on the eyes for extended reading</span>
                                            </div>
                                        </label>
                                        <label class=\"radio-option\">
                                            <input type=\"radio\" name=\"theme\" value=\"system\">
                                            <span class=\"radio-custom\"></span>
                                            <div class=\"radio-info\">
                                                <strong>System</strong>
                                                <span>Follow your device's theme setting</span>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                                
                                <div class=\"preference-group\">
                                    <label>Font Size</label>
                                    <div class=\"radio-group\">
                                        <label class=\"radio-option\">
                                            <input type=\"radio\" name=\"fontSize\" value=\"small\">
                                            <span class=\"radio-custom\"></span>
                                            <span>Small</span>
                                        </label>
                                        <label class=\"radio-option\">
                                            <input type=\"radio\" name=\"fontSize\" value=\"medium\">
                                            <span class=\"radio-custom\"></span>
                                            <span>Medium</span>
                                        </label>
                                        <label class=\"radio-option\">
                                            <input type=\"radio\" name=\"fontSize\" value=\"large\">
                                            <span class=\"radio-custom\"></span>
                                            <span>Large</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Accessibility Preferences -->
                            <div class=\"preferences-section\">
                                <h3><i class=\"fas fa-universal-access\"></i> Accessibility</h3>
                                
                                <div class=\"preference-toggle\">
                                    <label class=\"switch\">
                                        <input type=\"checkbox\" id=\"reducedMotion\">
                                        <span class=\"slider\"></span>
                                    </label>
                                    <div class=\"toggle-info\">
                                        <strong>Reduced Motion</strong>
                                        <span>Minimize animations and transitions</span>
                                    </div>
                                </div>
                                
                                <div class=\"preference-toggle\">
                                    <label class=\"switch\">
                                        <input type=\"checkbox\" id=\"highContrast\">
                                        <span class=\"slider\"></span>
                                    </label>
                                    <div class=\"toggle-info\">
                                        <strong>High Contrast</strong>
                                        <span>Increase contrast for better readability</span>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Notification Preferences -->
                            <div class=\"preferences-section\">
                                <h3><i class=\"fas fa-bell\"></i> Notifications</h3>
                                
                                <div class=\"preference-toggle\">
                                    <label class=\"switch\">
                                        <input type=\"checkbox\" id=\"emailNotifications\">
                                        <span class=\"slider\"></span>
                                    </label>
                                    <div class=\"toggle-info\">
                                        <strong>Email Notifications</strong>
                                        <span>Receive article updates via email</span>
                                    </div>
                                </div>
                                
                                <div class=\"preference-toggle\">
                                    <label class=\"switch\">
                                        <input type=\"checkbox\" id=\"pushNotifications\">
                                        <span class=\"slider\"></span>
                                    </label>
                                    <div class=\"toggle-info\">
                                        <strong>Push Notifications</strong>
                                        <span>Get instant updates on new articles</span>
                                    </div>
                                </div>
                                
                                <div class=\"preference-toggle\">
                                    <label class=\"switch\">
                                        <input type=\"checkbox\" id=\"newsletterSubscription\">
                                        <span class=\"slider\"></span>
                                    </label>
                                    <div class=\"toggle-info\">
                                        <strong>Newsletter</strong>
                                        <span>Weekly digest of top articles</span>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Privacy Preferences -->
                            <div class=\"preferences-section\">
                                <h3><i class=\"fas fa-shield-alt\"></i> Privacy</h3>
                                
                                <div class=\"preference-toggle\">
                                    <label class=\"switch\">
                                        <input type=\"checkbox\" id=\"showReadingHistory\">
                                        <span class=\"slider\"></span>
                                    </label>
                                    <div class=\"toggle-info\">
                                        <strong>Public Reading History</strong>
                                        <span>Allow others to see what you've read</span>
                                    </div>
                                </div>
                                
                                <div class=\"preference-toggle\">
                                    <label class=\"switch\">
                                        <input type=\"checkbox\" id=\"showBookmarks\">
                                        <span class=\"slider\"></span>
                                    </label>
                                    <div class=\"toggle-info\">
                                        <strong>Public Bookmarks</strong>
                                        <span>Allow others to see your bookmarked articles</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class=\"preferences-actions\">
                                <button type=\"button\" class=\"btn btn-secondary\" id=\"cancelPreferences\">Cancel</button>
                                <button type=\"submit\" class=\"btn btn-primary\">
                                    <i class=\"fas fa-save\"></i>
                                    <span>Save Preferences</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(preferencesModal);
        this.preferencesModal = preferencesModal;
    }

    // ==================== EVENT LISTENERS ====================
    
    setupEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            // Profile modal events
            document.addEventListener('click', (e) => {
                // View Profile
                if (e.target.closest('#viewProfile')) {
                    e.preventDefault();
                    this.openProfileModal();
                }
                
                // User Settings
                if (e.target.closest('#userSettings')) {
                    e.preventDefault();
                    this.openPreferencesModal();
                }
                
                // Close modals
                if (e.target.closest('#closeProfileModal') || e.target.classList.contains('profile-modal-overlay')) {
                    this.closeProfileModal();
                }
                
                if (e.target.closest('#closePreferencesModal') || e.target.classList.contains('preferences-modal-overlay')) {
                    this.closePreferencesModal();
                }
                
                // Cancel buttons
                if (e.target.closest('#cancelProfileEdit')) {
                    this.closeProfileModal();
                }
                
                if (e.target.closest('#cancelPreferences')) {
                    this.closePreferencesModal();
                }
                
                // Change avatar
                if (e.target.closest('#changeAvatarBtn')) {
                    this.toggleAvatarOptions();
                }
                
                // Select avatar
                if (e.target.closest('.avatar-option')) {
                    this.selectAvatar(e.target.closest('.avatar-option'));
                }
            });
            
            // Form submissions
            document.addEventListener('submit', (e) => {
                if (e.target.id === 'profileForm') {
                    e.preventDefault();
                    this.handleProfileUpdate();
                }
                
                if (e.target.id === 'preferencesForm') {
                    e.preventDefault();
                    this.handlePreferencesUpdate();
                }
            });
            
            // Close modals on Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.closeProfileModal();
                    this.closePreferencesModal();
                }
            });
        });
    }

    // ==================== MODAL MANAGEMENT ====================
    
    openProfileModal() {
        if (!window.userAuth || !window.userAuth.isLoggedIn()) {
            console.error('User not logged in');
            return;
        }
        
        this.currentUser = window.userAuth.getCurrentUser();
        this.populateProfileForm();
        this.loadAvatarOptions();
        
        this.profileModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    closeProfileModal() {
        this.profileModal.classList.remove('active');
        document.body.style.overflow = '';
        this.resetProfileForm();
    }
    
    openPreferencesModal() {
        if (!window.userAuth || !window.userAuth.isLoggedIn()) {
            console.error('User not logged in');
            return;
        }
        
        this.currentUser = window.userAuth.getCurrentUser();
        this.populatePreferencesForm();
        
        this.preferencesModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    closePreferencesModal() {
        this.preferencesModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ==================== FORM POPULATION ====================
    
    populateProfileForm() {
        if (!this.currentUser) return;
        
        document.getElementById('editFullName').value = this.currentUser.fullName || '';
        document.getElementById('editUsername').value = this.currentUser.username || '';
        document.getElementById('editEmail').value = this.currentUser.email || '';
        document.getElementById('editBio').value = this.currentUser.profile?.bio || '';
        document.getElementById('editInterests').value = this.currentUser.profile?.interests?.join(', ') || '';
        
        // Social links
        document.getElementById('editTwitter').value = this.currentUser.profile?.socialLinks?.twitter || '';
        document.getElementById('editGithub').value = this.currentUser.profile?.socialLinks?.github || '';
        document.getElementById('editLinkedin').value = this.currentUser.profile?.socialLinks?.linkedin || '';
        document.getElementById('editWebsite').value = this.currentUser.profile?.socialLinks?.website || '';
        
        // Privacy settings
        document.getElementById('profilePublic').checked = this.currentUser.profile?.isPublic !== false;
        
        // Avatar preview
        document.getElementById('currentAvatarPreview').src = this.currentUser.avatar;
    }
    
    populatePreferencesForm() {
        if (!this.currentUser || !this.currentUser.preferences) return;
        
        const prefs = this.currentUser.preferences;
        
        // Theme
        const themeRadio = document.querySelector(`input[name=\"theme\"][value=\"${prefs.theme || 'system'}\"]`);
        if (themeRadio) themeRadio.checked = true;
        
        // Font size
        const fontSizeRadio = document.querySelector(`input[name=\"fontSize\"][value=\"${prefs.fontSize || 'medium'}\"]`);
        if (fontSizeRadio) fontSizeRadio.checked = true;
        
        // Accessibility
        document.getElementById('reducedMotion').checked = prefs.reducedMotion || false;
        document.getElementById('highContrast').checked = prefs.highContrast || false;
        
        // Notifications
        document.getElementById('emailNotifications').checked = prefs.notifications?.email !== false;
        document.getElementById('pushNotifications').checked = prefs.notifications?.push || false;
        document.getElementById('newsletterSubscription').checked = prefs.notifications?.newsletter !== false;
        
        // Privacy
        document.getElementById('showReadingHistory').checked = prefs.privacy?.showReadingHistory || false;
        document.getElementById('showBookmarks').checked = prefs.privacy?.showBookmarks || false;
    }

    // ==================== AVATAR MANAGEMENT ====================
    
    loadAvatarOptions() {
        const avatarGrid = document.getElementById('avatarGrid');
        const avatarOptions = [
            'https://api.dicebear.com/7.x/avataaars/svg?seed=felix',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=aneka',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=pumpkin',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=midnight',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=ocean',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=forest',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=sunset',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=mountain',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=desert',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=galaxy',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=thunder',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=rainbow'
        ];
        
        avatarGrid.innerHTML = avatarOptions.map(avatar => `
            <div class=\"avatar-option\" data-avatar=\"${avatar}\">
                <img src=\"${avatar}\" alt=\"Avatar option\">
            </div>
        `).join('');
    }
    
    toggleAvatarOptions() {
        const avatarOptions = document.getElementById('avatarOptions');
        avatarOptions.style.display = avatarOptions.style.display === 'none' ? 'block' : 'none';
    }
    
    selectAvatar(avatarElement) {
        const avatarUrl = avatarElement.dataset.avatar;
        document.getElementById('currentAvatarPreview').src = avatarUrl;
        this.toggleAvatarOptions();
    }

    // ==================== FORM HANDLERS ====================
    
    handleProfileUpdate() {
        const profileData = {
            fullName: document.getElementById('editFullName').value.trim(),
            username: document.getElementById('editUsername').value.trim(),
            email: document.getElementById('editEmail').value.trim(),
            avatar: document.getElementById('currentAvatarPreview').src,
            profile: {
                bio: document.getElementById('editBio').value.trim(),
                interests: document.getElementById('editInterests').value
                    .split(',')
                    .map(interest => interest.trim())
                    .filter(interest => interest.length > 0),
                socialLinks: {
                    twitter: document.getElementById('editTwitter').value.trim(),
                    github: document.getElementById('editGithub').value.trim(),
                    linkedin: document.getElementById('editLinkedin').value.trim(),
                    website: document.getElementById('editWebsite').value.trim()
                },
                isPublic: document.getElementById('profilePublic').checked
            }
        };
        
        const result = window.userAuth.updateProfile(profileData);
        
        if (result.success) {
            this.showMessage('Profile updated successfully!', 'success');
            setTimeout(() => {
                this.closeProfileModal();
            }, 1500);
        } else {
            this.showMessage(result.message, 'error');
        }
    }
    
    handlePreferencesUpdate() {
        const preferencesData = {
            preferences: {
                theme: document.querySelector('input[name=\"theme\"]:checked')?.value || 'system',
                fontSize: document.querySelector('input[name=\"fontSize\"]:checked')?.value || 'medium',
                reducedMotion: document.getElementById('reducedMotion').checked,
                highContrast: document.getElementById('highContrast').checked,
                notifications: {
                    email: document.getElementById('emailNotifications').checked,
                    push: document.getElementById('pushNotifications').checked,
                    newsletter: document.getElementById('newsletterSubscription').checked
                },
                privacy: {
                    showReadingHistory: document.getElementById('showReadingHistory').checked,
                    showBookmarks: document.getElementById('showBookmarks').checked
                }
            }
        };
        
        const result = window.userAuth.updateProfile(preferencesData);
        
        if (result.success) {
            this.applyPreferences(preferencesData.preferences);
            this.showMessage('Preferences saved successfully!', 'success');
            setTimeout(() => {
                this.closePreferencesModal();
            }, 1500);
        } else {
            this.showMessage(result.message, 'error');
        }
    }

    // ==================== PREFERENCE APPLICATION ====================
    
    applyPreferences(preferences) {
        // Apply theme
        if (preferences.theme && preferences.theme !== 'system') {
            document.documentElement.setAttribute('data-theme', preferences.theme);
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        
        // Apply font size
        document.documentElement.setAttribute('data-font-size', preferences.fontSize || 'medium');
        
        // Apply accessibility settings
        document.documentElement.setAttribute('data-reduced-motion', preferences.reducedMotion || false);
        document.documentElement.setAttribute('data-high-contrast', preferences.highContrast || false);
        
        console.log('Preferences applied:', preferences);
    }

    // ==================== UTILITY FUNCTIONS ====================
    
    resetProfileForm() {
        document.getElementById('profileForm').reset();
        document.getElementById('avatarOptions').style.display = 'none';
    }
    
    showMessage(message, type = 'info') {
        // Create a temporary message element
        const messageEl = document.createElement('div');
        messageEl.className = `profile-message ${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 8px;
            font-weight: 500;
            z-index: 10001;
            animation: slideInRight 0.3s ease;
        `;
        
        if (type === 'success') {
            messageEl.style.cssText += `
                background: rgba(34, 197, 94, 0.1);
                border: 1px solid rgba(34, 197, 94, 0.2);
                color: #22c55e;
            `;
        } else if (type === 'error') {
            messageEl.style.cssText += `
                background: rgba(239, 68, 68, 0.1);
                border: 1px solid rgba(239, 68, 68, 0.2);
                color: #ef4444;
            `;
        }
        
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            messageEl.remove();
        }, 3000);
    }

    // ==================== PUBLIC API ====================
    
    getCurrentUserProfile() {
        return this.currentUser;
    }
    
    refreshUserData() {
        this.currentUser = window.userAuth?.getCurrentUser();
    }
}

// Initialize the profile manager
window.UserProfileManager = UserProfileManager;

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.userProfileManager = new UserProfileManager();
    });
} else {
    window.userProfileManager = new UserProfileManager();
}

console.log('User Profile Management System loaded successfully');