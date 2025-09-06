/**
 * TechBlog Login Security Enhancer
 * Provides password strength validation, visibility toggles, and security features
 */

class LoginSecurityEnhancer {
    constructor() {
        this.failedAttempts = {};
        this.maxFailedAttempts = 5;
        this.lockoutDuration = 15 * 60 * 1000; // 15 minutes
        this.init();
    }

    init() {
        this.setupPasswordToggles();
        this.setupPasswordStrengthValidator();
        this.setupPasswordMatching();
        this.setupSecurityFeatures();
        this.loadFailedAttempts();
        console.log('Login Security Enhancer initialized');
    }

    // ==================== PASSWORD VISIBILITY TOGGLES ====================

    setupPasswordToggles() {
        const toggles = [
            { buttonId: 'loginPasswordToggle', inputId: 'loginPassword' },
            { buttonId: 'registerPasswordToggle', inputId: 'registerPassword' },
            { buttonId: 'confirmPasswordToggle', inputId: 'registerConfirmPassword' }
        ];

        toggles.forEach(({ buttonId, inputId }) => {
            const button = document.getElementById(buttonId);
            const input = document.getElementById(inputId);

            if (button && input) {
                button.addEventListener('click', () => {
                    this.togglePasswordVisibility(input, button);
                });
            }
        });
    }

    togglePasswordVisibility(input, button) {
        const icon = button.querySelector('i');
        const isPassword = input.type === 'password';
        
        input.type = isPassword ? 'text' : 'password';
        icon.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
        
        // Add visual feedback
        button.style.color = isPassword ? 'var(--accent-color)' : 'var(--text-secondary)';
        
        // Auto-hide after 3 seconds when showing password
        if (isPassword) {
            setTimeout(() => {
                if (input.type === 'text') {
                    input.type = 'password';
                    icon.className = 'fas fa-eye';
                    button.style.color = 'var(--text-secondary)';
                }
            }, 3000);
        }
    }

    // ==================== PASSWORD STRENGTH VALIDATION ====================

    setupPasswordStrengthValidator() {
        const passwordInput = document.getElementById('registerPassword');
        if (!passwordInput) return;

        passwordInput.addEventListener('input', (e) => {
            this.validatePasswordStrength(e.target.value);
        });

        passwordInput.addEventListener('focus', () => {
            this.showPasswordRequirements();
        });
    }

    validatePasswordStrength(password) {
        const requirements = {
            minLength: password.length >= 8,
            hasUppercase: /[A-Z]/.test(password),
            hasLowercase: /[a-z]/.test(password),
            hasNumber: /\d/.test(password),
            hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
        };

        // Update requirement indicators
        Object.keys(requirements).forEach(req => {
            const element = document.getElementById(req);
            if (element) {
                element.classList.toggle('met', requirements[req]);
            }
        });

        // Calculate strength
        const strength = this.calculatePasswordStrength(requirements);
        this.updateStrengthIndicator(strength);

        return strength;
    }

    calculatePasswordStrength(requirements) {
        const metRequirements = Object.values(requirements).filter(Boolean).length;
        
        if (metRequirements < 2) return 'weak';
        if (metRequirements < 3) return 'fair';
        if (metRequirements < 5) return 'good';
        return 'strong';
    }

    updateStrengthIndicator(strength) {
        const strengthFill = document.querySelector('.strength-fill');
        const strengthText = document.getElementById('strengthText');

        if (strengthFill) {
            // Remove all strength classes
            strengthFill.className = 'strength-fill';
            // Add current strength class
            strengthFill.classList.add(strength);
        }

        if (strengthText) {
            strengthText.textContent = strength.charAt(0).toUpperCase() + strength.slice(1);
            strengthText.className = strength;
        }
    }

    showPasswordRequirements() {
        const requirements = document.getElementById('passwordRequirements');
        if (requirements) {
            requirements.style.display = 'grid';
        }
    }

    // ==================== PASSWORD MATCHING ====================

    setupPasswordMatching() {
        const passwordInput = document.getElementById('registerPassword');
        const confirmInput = document.getElementById('registerConfirmPassword');
        
        if (!passwordInput || !confirmInput) return;

        const checkPasswordMatch = () => {
            const password = passwordInput.value;
            const confirm = confirmInput.value;
            
            if (confirm.length > 0) {
                this.updatePasswordMatch(password === confirm);
            } else {
                this.hidePasswordMatch();
            }
        };

        confirmInput.addEventListener('input', checkPasswordMatch);
        passwordInput.addEventListener('input', checkPasswordMatch);
    }

    updatePasswordMatch(isMatch) {
        const matchIndicator = document.getElementById('passwordMatch');
        if (!matchIndicator) return;

        matchIndicator.classList.add('show');
        matchIndicator.classList.toggle('match', isMatch);
        matchIndicator.classList.toggle('no-match', !isMatch);
        
        if (isMatch) {
            matchIndicator.innerHTML = '<i class="fas fa-check"></i> Passwords match';
        } else {
            matchIndicator.innerHTML = '<i class="fas fa-times"></i> Passwords do not match';
        }
    }

    hidePasswordMatch() {
        const matchIndicator = document.getElementById('passwordMatch');
        if (matchIndicator) {
            matchIndicator.classList.remove('show');
        }
    }

    // ==================== SECURITY FEATURES ====================

    setupSecurityFeatures() {
        // Monitor failed login attempts
        this.interceptLoginAttempts();
        
        // Detect suspicious activity
        this.setupSuspiciousActivityDetection();
        
        // Session security
        this.setupSessionSecurity();
    }

    interceptLoginAttempts() {
        // Override the original login handler to add security checks
        const originalLogin = window.loginPage?.handleLogin;
        if (originalLogin && window.loginPage) {
            window.loginPage.handleLogin = () => {
                const emailOrUsername = document.getElementById('loginEmailOrUsername')?.value.trim();
                
                if (this.isAccountLocked(emailOrUsername)) {
                    this.showLockoutMessage(emailOrUsername);
                    return;
                }
                
                // Call original login method
                const result = originalLogin.call(window.loginPage);
                
                // Track failed attempts
                if (result === false || this.wasLoginUnsuccessful()) {
                    this.recordFailedAttempt(emailOrUsername);
                } else {
                    this.clearFailedAttempts(emailOrUsername);
                }
                
                return result;
            };
        }
    }

    recordFailedAttempt(identifier) {
        if (!identifier) return;
        
        const now = Date.now();
        if (!this.failedAttempts[identifier]) {
            this.failedAttempts[identifier] = [];
        }
        
        this.failedAttempts[identifier].push(now);
        
        // Keep only recent attempts (within lockout duration)
        this.failedAttempts[identifier] = this.failedAttempts[identifier]
            .filter(timestamp => now - timestamp < this.lockoutDuration);
        
        this.saveFailedAttempts();
        
        // Show warning if approaching limit
        const attempts = this.failedAttempts[identifier].length;
        if (attempts >= this.maxFailedAttempts - 2) {
            this.showSecurityWarning(attempts);
        }
    }

    clearFailedAttempts(identifier) {
        if (identifier && this.failedAttempts[identifier]) {
            delete this.failedAttempts[identifier];
            this.saveFailedAttempts();
        }
    }

    isAccountLocked(identifier) {
        if (!identifier || !this.failedAttempts[identifier]) return false;
        
        const now = Date.now();
        const recentAttempts = this.failedAttempts[identifier]
            .filter(timestamp => now - timestamp < this.lockoutDuration);
        
        return recentAttempts.length >= this.maxFailedAttempts;
    }

    showLockoutMessage(identifier) {
        const remainingTime = this.getRemainingLockoutTime(identifier);
        const minutes = Math.ceil(remainingTime / (60 * 1000));
        
        if (window.loginPage && window.loginPage.showMessage) {
            window.loginPage.showMessage(
                `Account temporarily locked due to multiple failed attempts. Please try again in ${minutes} minute(s).`,
                'error'
            );
        }
    }

    getRemainingLockoutTime(identifier) {
        if (!this.failedAttempts[identifier]) return 0;
        
        const oldestAttempt = Math.min(...this.failedAttempts[identifier]);
        const lockoutEnd = oldestAttempt + this.lockoutDuration;
        
        return Math.max(0, lockoutEnd - Date.now());
    }

    showSecurityWarning(attempts) {
        const remaining = this.maxFailedAttempts - attempts;
        if (window.loginPage && window.loginPage.showMessage) {
            window.loginPage.showMessage(
                `Warning: ${remaining} attempt(s) remaining before account lockout.`,
                'error'
            );
        }
    }

    wasLoginUnsuccessful() {
        // Check if the last message was an error indicating failed login
        const messageEl = document.getElementById('loginMessage');
        return messageEl && 
               messageEl.classList.contains('error') && 
               messageEl.style.display !== 'none';
    }

    setupSuspiciousActivityDetection() {
        // Detect rapid form submissions
        let lastSubmission = 0;
        const minSubmissionInterval = 1000; // 1 second

        document.addEventListener('submit', (e) => {
            if (e.target.id === 'loginForm' || e.target.id === 'registerForm') {
                const now = Date.now();
                if (now - lastSubmission < minSubmissionInterval) {
                    e.preventDefault();
                    this.showSuspiciousActivityWarning();
                }
                lastSubmission = now;
            }
        });
    }

    showSuspiciousActivityWarning() {
        if (window.loginPage && window.loginPage.showMessage) {
            window.loginPage.showMessage(
                'Please wait before submitting again.',
                'error'
            );
        }
    }

    setupSessionSecurity() {
        // Clear sensitive form data on page unload
        window.addEventListener('beforeunload', () => {
            this.clearSensitiveData();
        });

        // Auto-clear forms after inactivity
        let inactivityTimer;
        const inactivityTimeout = 10 * 60 * 1000; // 10 minutes

        const resetInactivityTimer = () => {
            clearTimeout(inactivityTimer);
            inactivityTimer = setTimeout(() => {
                this.clearSensitiveData();
                if (window.loginPage && window.loginPage.showMessage) {
                    window.loginPage.showMessage(
                        'Forms cleared due to inactivity for security.',
                        'info'
                    );
                }
            }, inactivityTimeout);
        };

        document.addEventListener('mousedown', resetInactivityTimer);
        document.addEventListener('keydown', resetInactivityTimer);
        resetInactivityTimer();
    }

    clearSensitiveData() {
        const sensitiveFields = [
            'loginPassword',
            'registerPassword', 
            'registerConfirmPassword'
        ];

        sensitiveFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.value = '';
            }
        });
    }

    // ==================== DATA PERSISTENCE ====================

    saveFailedAttempts() {
        try {
            localStorage.setItem('techblog_failed_attempts', JSON.stringify(this.failedAttempts));
        } catch (error) {
            console.error('Error saving failed attempts:', error);
        }
    }

    loadFailedAttempts() {
        try {
            const saved = localStorage.getItem('techblog_failed_attempts');
            if (saved) {
                this.failedAttempts = JSON.parse(saved);
                
                // Clean up old attempts
                const now = Date.now();
                Object.keys(this.failedAttempts).forEach(identifier => {
                    this.failedAttempts[identifier] = this.failedAttempts[identifier]
                        .filter(timestamp => now - timestamp < this.lockoutDuration);
                    
                    if (this.failedAttempts[identifier].length === 0) {
                        delete this.failedAttempts[identifier];
                    }
                });
                
                this.saveFailedAttempts();
            }
        } catch (error) {
            console.error('Error loading failed attempts:', error);
            this.failedAttempts = {};
        }
    }

    // ==================== PUBLIC API ====================

    getPasswordStrength(password) {
        const requirements = {
            minLength: password.length >= 8,
            hasUppercase: /[A-Z]/.test(password),
            hasLowercase: /[a-z]/.test(password),
            hasNumber: /\d/.test(password),
            hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
        };

        return this.calculatePasswordStrength(requirements);
    }

    isPasswordSecure(password) {
        return this.getPasswordStrength(password) === 'strong';
    }

    clearAllFailedAttempts() {
        this.failedAttempts = {};
        this.saveFailedAttempts();
    }
}

// Initialize the security enhancer
window.LoginSecurityEnhancer = LoginSecurityEnhancer;

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.loginSecurityEnhancer = new LoginSecurityEnhancer();
    });
} else {
    window.loginSecurityEnhancer = new LoginSecurityEnhancer();
}

console.log('Login Security Enhancer loaded successfully');