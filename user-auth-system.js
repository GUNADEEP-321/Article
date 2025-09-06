/**
 * TechBlog User Authentication System
 * Provides complete user registration, login, profile management, and session handling
 * Features: Local storage-based authentication, profile customization, preferences management
 */

class UserAuthSystem {
    constructor() {
        this.currentUser = null;
        this.users = [];
        this.sessionTimeout = 24 * 60 * 60 * 1000; // 24 hours
        this.init();
    }

    init() {
        this.loadUsers();
        this.loadCurrentSession();
        this.setupEventListeners();
        this.createAuthUI();
        
        // Ensure proper UI state after initialization
        setTimeout(() => {
            if (!this.currentUser) {
                this.updateUIForLoggedOutUser();
                console.log('UI updated for logged out state');
            } else {
                this.updateUIForLoggedInUser();
                console.log('UI updated for logged in state');
            }
        }, 100);
        
        console.log('User Authentication System initialized');
    }

    // ==================== DATA MANAGEMENT ====================
    
    loadUsers() {
        const savedUsers = localStorage.getItem('techblog_users');
        this.users = savedUsers ? JSON.parse(savedUsers) : [];
    }

    saveUsers() {
        localStorage.setItem('techblog_users', JSON.stringify(this.users));
    }

    loadCurrentSession() {
        const sessionData = localStorage.getItem('techblog_session');
        if (sessionData) {
            const session = JSON.parse(sessionData);
            // Check if session is still valid
            if (Date.now() - session.timestamp < this.sessionTimeout) {
                this.currentUser = session.user;
                this.updateUIForLoggedInUser();
            } else {
                this.logout();
            }
        }
    }

    saveSession(user) {
        const sessionData = {
            user: user,
            timestamp: Date.now()
        };
        localStorage.setItem('techblog_session', JSON.stringify(sessionData));
    }

    // ==================== USER REGISTRATION ====================
    
    register(userData) {
        const { username, email, password, fullName } = userData;
        
        // Validation
        const validation = this.validateRegistration(userData);
        if (!validation.isValid) {
            return { success: false, message: validation.message };
        }

        // Check if user already exists
        if (this.users.find(user => user.email === email || user.username === username)) {
            return { success: false, message: 'User with this email or username already exists' };
        }

        // Create new user
        const newUser = {
            id: this.generateUserId(),
            username,
            email,
            fullName,
            password: this.hashPassword(password), // In real app, use proper hashing
            avatar: this.getDefaultAvatar(),
            joinDate: new Date().toISOString(),
            preferences: this.getDefaultPreferences(),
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

        this.users.push(newUser);
        this.saveUsers();
        
        console.log('User registered successfully:', username);
        return { success: true, message: 'Registration successful!', user: newUser };
    }

    validateRegistration(userData) {
        const { username, email, password, fullName } = userData;
        
        if (!username || username.length < 3) {
            return { isValid: false, message: 'Username must be at least 3 characters long' };
        }
        
        if (!email || !this.isValidEmail(email)) {
            return { isValid: false, message: 'Please enter a valid email address' };
        }
        
        // Enhanced password validation
        const passwordValidation = this.validatePasswordStrength(password);
        if (!passwordValidation.isValid) {
            return { isValid: false, message: passwordValidation.message };
        }
        
        if (!fullName || fullName.length < 2) {
            return { isValid: false, message: 'Full name must be at least 2 characters long' };
        }
        
        return { isValid: true };
    }

    validatePasswordStrength(password) {
        if (!password || password.length < 8) {
            return { isValid: false, message: 'Password must be at least 8 characters long' };
        }
        
        const requirements = {
            hasUppercase: /[A-Z]/.test(password),
            hasLowercase: /[a-z]/.test(password),
            hasNumber: /\d/.test(password),
            hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
        };
        
        const metRequirements = Object.values(requirements).filter(Boolean).length;
        
        if (metRequirements < 3) {
            return { 
                isValid: false, 
                message: 'Password must contain at least 3 of the following: uppercase letter, lowercase letter, number, special character'
            };
        }
        
        return { isValid: true };
    }

    // ==================== USER LOGIN ====================
    
    login(credentials) {
        const { emailOrUsername, password } = credentials;
        
        // Find user by email or username
        const user = this.users.find(u => 
            u.email === emailOrUsername || u.username === emailOrUsername
        );
        
        if (!user) {
            return { success: false, message: 'User not found' };
        }
        
        // Check password
        if (!this.verifyPassword(password, user.password)) {
            return { success: false, message: 'Invalid password' };
        }
        
        // Update last login
        user.lastLogin = new Date().toISOString();
        this.saveUsers();
        
        // Set current user and save session
        this.currentUser = user;
        this.saveSession(user);
        this.updateUIForLoggedInUser();
        
        console.log('User logged in successfully:', user.username);
        return { success: true, message: 'Login successful!', user };
    }

    // ==================== USER LOGOUT ====================
    
    logout() {
        this.currentUser = null;
        localStorage.removeItem('techblog_session');
        this.updateUIForLoggedOutUser();
        console.log('User logged out');
    }

    // ==================== PROFILE MANAGEMENT ====================
    
    updateProfile(profileData) {
        if (!this.currentUser) {
            return { success: false, message: 'No user logged in' };
        }
        
        const user = this.users.find(u => u.id === this.currentUser.id);
        if (!user) {
            return { success: false, message: 'User not found' };
        }
        
        // Update profile fields
        Object.keys(profileData).forEach(key => {
            if (key === 'profile') {
                user.profile = { ...user.profile, ...profileData.profile };
            } else if (key === 'preferences') {
                user.preferences = { ...user.preferences, ...profileData.preferences };
            } else {
                user[key] = profileData[key];
            }
        });
        
        this.saveUsers();
        this.currentUser = user;
        this.saveSession(user);
        
        console.log('Profile updated for:', user.username);
        return { success: true, message: 'Profile updated successfully!' };
    }

    // ==================== UTILITY FUNCTIONS ====================
    
    generateUserId() {
        return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    hashPassword(password) {
        // In a real application, use proper password hashing (bcrypt, etc.)
        // This is a simple hash for demonstration
        return btoa(password + 'techblog_salt');
    }

    verifyPassword(password, hashedPassword) {
        return this.hashPassword(password) === hashedPassword;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    getDefaultAvatar() {
        const avatarOptions = [
            'https://api.dicebear.com/7.x/avataaars/svg?seed=felix',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=aneka',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=pumpkin',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=midnight',
            'https://api.dicebear.com/7.x/avataaars/svg?seed=ocean'
        ];
        return avatarOptions[Math.floor(Math.random() * avatarOptions.length)];
    }

    getDefaultPreferences() {
        return {
            theme: 'system', // light, dark, system
            fontSize: 'medium', // small, medium, large
            reducedMotion: false,
            highContrast: false,
            notifications: {
                email: true,
                push: false,
                newsletter: true
            },
            privacy: {
                showProfile: true,
                showReadingHistory: false,
                showBookmarks: false
            }
        };
    }

    // ==================== UI MANAGEMENT ====================
    
    createAuthUI() {
        console.log('Creating auth UI...');
        
        // Create login/register modal
        const authModal = document.createElement('div');
        authModal.className = 'auth-modal';
        authModal.id = 'authModal';
        authModal.innerHTML = `
            <div class="auth-modal-overlay">
                <div class="auth-modal-content">
                    <div class="auth-modal-header">
                        <h2 id="authModalTitle">Welcome to TechBlog</h2>
                        <button class="auth-modal-close" id="closeAuthModal">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    
                    <div class="auth-tabs">
                        <button class="auth-tab active" data-tab="login">Login</button>
                        <button class="auth-tab" data-tab="register">Register</button>
                    </div>
                    
                    <!-- Login Form -->
                    <form class="auth-form active" id="loginForm" data-form="login">
                        <div class="form-group">
                            <label for="loginEmailOrUsername">Email or Username</label>
                            <input type="text" id="loginEmailOrUsername" required>
                        </div>
                        <div class="form-group">
                            <label for="loginPassword">Password</label>
                            <input type="password" id="loginPassword" required>
                        </div>
                        <button type="submit" class="btn btn-primary btn-full">
                            <span>Login</span>
                            <i class="fas fa-sign-in-alt"></i>
                        </button>
                    </form>
                    
                    <!-- Register Form -->
                    <form class="auth-form" id="registerForm" data-form="register">
                        <div class="form-group">
                            <label for="registerFullName">Full Name</label>
                            <input type="text" id="registerFullName" required>
                        </div>
                        <div class="form-group">
                            <label for="registerUsername">Username</label>
                            <input type="text" id="registerUsername" required>
                        </div>
                        <div class="form-group">
                            <label for="registerEmail">Email</label>
                            <input type="email" id="registerEmail" required>
                        </div>
                        <div class="form-group">
                            <label for="registerPassword">Password</label>
                            <input type="password" id="registerPassword" required>
                        </div>
                        <div class="form-group">
                            <label for="registerConfirmPassword">Confirm Password</label>
                            <input type="password" id="registerConfirmPassword" required>
                        </div>
                        <button type="submit" class="btn btn-primary btn-full">
                            <span>Create Account</span>
                            <i class="fas fa-user-plus"></i>
                        </button>
                    </form>
                    
                    <div class="auth-message" id="authMessage"></div>
                </div>
            </div>
        `;
        
        document.body.appendChild(authModal);
        console.log('Auth modal created and added to body');
        
        // Add user menu to navbar
        this.addUserMenuToNavbar();
    }

    addUserMenuToNavbar() {
        let retryCount = 0;
        const maxRetries = 10;
        
        const tryCreateMenu = () => {
            retryCount++;
            console.log(`Attempting to create user menu (attempt ${retryCount}/${maxRetries})`);
            
            const navActions = document.querySelector('.nav-actions');
            if (!navActions) {
                if (retryCount < maxRetries) {
                    console.warn('Nav actions container not found, retrying in 100ms...');
                    setTimeout(tryCreateMenu, 100);
                } else {
                    console.error('Failed to find nav-actions container after maximum retries');
                }
                return;
            }
            
            console.log('Nav actions container found:', navActions);
            
            // Check if user menu already exists
            const existingMenu = document.getElementById('userMenu');
            if (existingMenu) {
                console.log('User menu already exists, updating state instead');
                this.ensureButtonVisibility();
                return;
            }
            
            const userMenu = document.createElement('div');
            userMenu.className = 'user-menu';
            userMenu.id = 'userMenu';
            userMenu.innerHTML = `
                <!-- When logged out -->
                <div class="auth-buttons" id="authButtons">
                    <button class="btn btn-secondary btn-sm" id="loginBtn">
                        <i class="fas fa-sign-in-alt"></i>
                        <span>Login</span>
                    </button>
                </div>
                
                <!-- When logged in -->
                <div class="user-profile-menu" id="userProfileMenu" style="display: none;">
                    <button class="user-profile-btn" id="userProfileBtn">
                        <img src="" alt="User Avatar" class="user-avatar" id="userAvatar">
                        <span class="user-name" id="userName"></span>
                        <i class="fas fa-chevron-down"></i>
                    </button>
                    
                    <div class="user-dropdown" id="userDropdown">
                        <div class="user-dropdown-header">
                            <img src="" alt="User Avatar" class="dropdown-avatar" id="dropdownAvatar">
                            <div class="dropdown-user-info">
                                <span class="dropdown-name" id="dropdownName"></span>
                                <span class="dropdown-email" id="dropdownEmail"></span>
                            </div>
                        </div>
                        
                        <div class="user-dropdown-menu">
                            <a href="user-dashboard.html" class="dropdown-item" id="viewDashboard">
                                <i class="fas fa-tachometer-alt"></i>
                                <span>Dashboard</span>
                            </a>
                            <a href="#" class="dropdown-item" id="viewProfile">
                                <i class="fas fa-user"></i>
                                <span>My Profile</span>
                            </a>
                            <a href="#" class="dropdown-item" id="userBookmarks">
                                <i class="fas fa-bookmark"></i>
                                <span>Bookmarks</span>
                            </a>
                            <a href="#" class="dropdown-item" id="userHistory">
                                <i class="fas fa-history"></i>
                                <span>Reading History</span>
                            </a>
                            <a href="#" class="dropdown-item" id="userSettings">
                                <i class="fas fa-cog"></i>
                                <span>Settings</span>
                            </a>
                            <hr class="dropdown-divider">
                            <a href="#" class="dropdown-item" id="logoutBtn">
                                <i class="fas fa-sign-out-alt"></i>
                                <span>Logout</span>
                            </a>
                        </div>
                    </div>
                </div>
            `;
            
            // Insert before the theme toggle
            const themeToggle = navActions.querySelector('.theme-toggle');
            if (themeToggle) {
                navActions.insertBefore(userMenu, themeToggle);
                console.log('User menu added before theme toggle');
            } else {
                navActions.appendChild(userMenu);
                console.log('User menu appended to nav actions');
            }
            
            // Verify login button was created and add multiple event handlers
            setTimeout(() => {
                this.setupLoginButtonHandlers();
                this.ensureButtonVisibility();
            }, 50);
        };
        
        tryCreateMenu();
    }

    setupLoginButtonHandlers() {
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            console.log('Setting up login button handlers');
            
            // Remove any existing listeners to avoid duplicates
            const newLoginBtn = loginBtn.cloneNode(true);
            loginBtn.parentNode.replaceChild(newLoginBtn, loginBtn);
            
            // Add multiple event handlers for maximum reliability
            newLoginBtn.addEventListener('click', this.handleLoginButtonClick.bind(this));
            newLoginBtn.addEventListener('mousedown', this.handleLoginButtonClick.bind(this));
            
            // Verify button functionality
            console.log('Login button handlers set up successfully');
            console.log('Login button element:', newLoginBtn);
            console.log('Login button parent:', newLoginBtn.parentElement);
            console.log('Login button visible:', window.getComputedStyle(newLoginBtn).display !== 'none');
        } else {
            console.error('Login button not found for handler setup!');
        }
    }

    handleLoginButtonClick(e) {
        console.log('Login button clicked - handler called', e.type);
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        // Force redirect
        window.location.href = 'login.html';
    }

    ensureButtonVisibility() {
        const authButtons = document.getElementById('authButtons');
        const userProfileMenu = document.getElementById('userProfileMenu');
        const loginBtn = document.getElementById('loginBtn');
        
        if (!this.currentUser) {
            // User is logged out - show login button
            if (authButtons) {
                authButtons.style.display = 'block';
                console.log('Auth buttons set to visible');
            }
            if (userProfileMenu) {
                userProfileMenu.style.display = 'none';
                console.log('User profile menu hidden');
            }
            if (loginBtn) {
                loginBtn.style.display = 'block';
                console.log('Login button forced visible');
            }
        } else {
            // User is logged in - show profile menu
            if (authButtons) {
                authButtons.style.display = 'none';
                console.log('Auth buttons hidden');
            }
            if (userProfileMenu) {
                userProfileMenu.style.display = 'block';
                console.log('User profile menu visible');
            }
        }
    }

    setupEventListeners() {
        const setupEvents = () => {
            console.log('Setting up auth event listeners...');
            
            // Auth modal events
            document.addEventListener('click', (e) => {
                // Login button - redirect to login page (multiple selectors for reliability)
                if (e.target.closest('#loginBtn') || e.target.id === 'loginBtn' || 
                    (e.target.closest('.btn') && e.target.closest('.btn').id === 'loginBtn')) {
                    console.log('Login button clicked via event delegation');
                    e.preventDefault();
                    e.stopPropagation();
                    window.location.href = 'login.html';
                    return;
                }
                
                // Close modal
                if (e.target.closest('#closeAuthModal') || e.target.classList.contains('auth-modal-overlay')) {
                    this.hideAuthModal();
                }
                
                // Tab switching
                if (e.target.classList.contains('auth-tab')) {
                    this.switchAuthTab(e.target.dataset.tab);
                }
                
                // User profile dropdown
                if (e.target.closest('#userProfileBtn')) {
                    this.toggleUserDropdown();
                }
                
                // Logout
                if (e.target.closest('#logoutBtn')) {
                    e.preventDefault();
                    this.logout();
                }
                
                // Close dropdown when clicking outside
                if (!e.target.closest('.user-profile-menu')) {
                    this.closeUserDropdown();
                }
            });
            
            // Form submissions
            document.addEventListener('submit', (e) => {
                if (e.target.id === 'loginForm') {
                    e.preventDefault();
                    this.handleLogin();
                }
                
                if (e.target.id === 'registerForm') {
                    e.preventDefault();
                    this.handleRegister();
                }
            });
            
            // Close modal on Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.hideAuthModal();
                    this.closeUserDropdown();
                }
            });
            
            console.log('Auth event listeners set up successfully');
        };
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', setupEvents);
        } else {
            setupEvents();
        }
    }

    // ==================== EVENT HANDLERS ====================
    
    handleLogin() {
        const emailOrUsername = document.getElementById('loginEmailOrUsername').value.trim();
        const password = document.getElementById('loginPassword').value;
        
        const result = this.login({ emailOrUsername, password });
        this.showAuthMessage(result.message, result.success ? 'success' : 'error');
        
        if (result.success) {
            setTimeout(() => {
                this.hideAuthModal();
            }, 1500);
        }
    }

    handleRegister() {
        const fullName = document.getElementById('registerFullName').value.trim();
        const username = document.getElementById('registerUsername').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        
        if (password !== confirmPassword) {
            this.showAuthMessage('Passwords do not match', 'error');
            return;
        }
        
        const result = this.register({ fullName, username, email, password });
        this.showAuthMessage(result.message, result.success ? 'success' : 'error');
        
        if (result.success) {
            // Auto login after successful registration
            setTimeout(() => {
                this.login({ emailOrUsername: email, password });
                this.hideAuthModal();
            }, 1500);
        }
    }

    // ==================== UI HELPERS ====================
    
    showAuthModal(tab = 'login') {
        const modal = document.getElementById('authModal');
        modal.classList.add('active');
        this.switchAuthTab(tab);
        document.body.style.overflow = 'hidden';
    }

    hideAuthModal() {
        const modal = document.getElementById('authModal');
        modal.classList.remove('active');
        document.body.style.overflow = '';
        this.clearAuthForms();
    }

    switchAuthTab(tab) {
        // Update tabs
        document.querySelectorAll('.auth-tab').forEach(tabBtn => {
            tabBtn.classList.toggle('active', tabBtn.dataset.tab === tab);
        });
        
        // Update forms
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.toggle('active', form.dataset.form === tab);
        });
        
        // Update title
        const title = document.getElementById('authModalTitle');
        title.textContent = tab === 'login' ? 'Welcome Back!' : 'Join TechBlog';
    }

    clearAuthForms() {
        document.getElementById('loginForm').reset();
        document.getElementById('registerForm').reset();
        this.hideAuthMessage();
    }

    showAuthMessage(message, type = 'info') {
        const messageEl = document.getElementById('authMessage');
        messageEl.textContent = message;
        messageEl.className = `auth-message ${type}`;
        messageEl.style.display = 'block';
    }

    hideAuthMessage() {
        const messageEl = document.getElementById('authMessage');
        messageEl.style.display = 'none';
    }

    updateUIForLoggedInUser() {
        const authButtons = document.getElementById('authButtons');
        const userProfileMenu = document.getElementById('userProfileMenu');
        
        if (authButtons) authButtons.style.display = 'none';
        if (userProfileMenu) userProfileMenu.style.display = 'block';
        
        if (this.currentUser) {
            // Update user info in UI
            const userName = document.getElementById('userName');
            const userAvatar = document.getElementById('userAvatar');
            const dropdownName = document.getElementById('dropdownName');
            const dropdownEmail = document.getElementById('dropdownEmail');
            const dropdownAvatar = document.getElementById('dropdownAvatar');
            
            if (userName) userName.textContent = this.currentUser.username;
            if (userAvatar) userAvatar.src = this.currentUser.avatar;
            if (dropdownName) dropdownName.textContent = this.currentUser.fullName;
            if (dropdownEmail) dropdownEmail.textContent = this.currentUser.email;
            if (dropdownAvatar) dropdownAvatar.src = this.currentUser.avatar;
        }
    }

    updateUIForLoggedOutUser() {
        console.log('Updating UI for logged out user');
        
        this.ensureButtonVisibility();
        this.closeUserDropdown();
        
        // Also verify login button handlers are set up
        setTimeout(() => {
            const loginBtn = document.getElementById('loginBtn');
            if (loginBtn && !loginBtn.dataset.handlersSet) {
                this.setupLoginButtonHandlers();
                loginBtn.dataset.handlersSet = 'true';
            }
        }, 100);
    }

    toggleUserDropdown() {
        const dropdown = document.getElementById('userDropdown');
        dropdown.classList.toggle('active');
    }

    closeUserDropdown() {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) dropdown.classList.remove('active');
    }

    // ==================== PUBLIC API ====================
    
    getCurrentUser() {
        return this.currentUser;
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    getUserById(id) {
        return this.users.find(user => user.id === id);
    }

    getAllUsers() {
        return this.users.map(user => ({
            id: user.id,
            username: user.username,
            fullName: user.fullName,
            avatar: user.avatar,
            joinDate: user.joinDate
        }));
    }
}

// Initialize the authentication system
window.UserAuthSystem = UserAuthSystem;

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.userAuth = new UserAuthSystem();
    });
} else {
    window.userAuth = new UserAuthSystem();
}

console.log('User Authentication System loaded successfully');