/**
 * Enhanced Login Page Interactions and Animations
 * Provides smooth animations, micro-interactions, and enhanced UX
 */

class EnhancedLoginPage {
    constructor() {
        this.init();
    }

    init() {
        this.setupTabSlider();
        this.setupFloatingLabels();
        this.setupCopyButtons();
        this.setupFormAnimations();
        this.setupLoadingStates();
        this.setupMicroInteractions();
        this.setupSuccessAnimations();
        console.log('Enhanced Login Page initialized');
    }

    setupTabSlider() {
        const tabs = document.querySelectorAll('.login-tab');
        const slider = document.querySelector('.tab-slider');
        
        if (!slider || !tabs.length) return;

        tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => {
                // Move slider
                const translateX = index * 100;
                slider.style.transform = `translateX(${translateX}%)`;
                
                // Add ripple effect
                this.createRippleEffect(tab);
                
                // Smooth form transition
                this.switchFormWithAnimation(tab.dataset.tab);
            });
        });
    }

    switchFormWithAnimation(targetTab) {
        const forms = document.querySelectorAll('.login-form');
        const activeForm = document.querySelector('.login-form.active');
        const targetForm = document.querySelector(`[data-form="${targetTab}"]`);
        
        if (!targetForm || targetForm === activeForm) return;

        // Fade out current form
        if (activeForm) {
            activeForm.style.animation = 'fadeOutDown 0.3s ease-out forwards';
            setTimeout(() => {
                activeForm.classList.remove('active');
                activeForm.style.animation = '';
            }, 300);
        }

        // Fade in target form
        setTimeout(() => {
            targetForm.classList.add('active');
            targetForm.style.animation = 'fadeInUp 0.4s ease-out forwards';
            
            // Focus first input
            const firstInput = targetForm.querySelector('input');
            if (firstInput) {
                setTimeout(() => firstInput.focus(), 100);
            }
        }, 150);

        // Update tab states
        document.querySelectorAll('.login-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === targetTab);
        });
    }

    setupFloatingLabels() {
        const inputs = document.querySelectorAll('.floating-label input');
        
        inputs.forEach(input => {
            // Initial check for pre-filled inputs
            this.updateLabelState(input);
            
            // Input events
            input.addEventListener('input', () => this.updateLabelState(input));
            input.addEventListener('focus', () => this.handleInputFocus(input));
            input.addEventListener('blur', () => this.handleInputBlur(input));
            
            // Validation on blur
            input.addEventListener('blur', () => this.validateInput(input));
        });
    }

    updateLabelState(input) {
        const formGroup = input.closest('.floating-label');
        if (!formGroup) return;

        const hasValue = input.value.trim() !== '';
        formGroup.classList.toggle('has-value', hasValue);
    }

    handleInputFocus(input) {
        const formGroup = input.closest('.floating-label');
        if (!formGroup) return;

        formGroup.classList.add('focused');
        
        // Add focus animation
        input.style.animation = 'inputFocusGlow 0.3s ease-out';
        setTimeout(() => {
            input.style.animation = '';
        }, 300);
    }

    handleInputBlur(input) {
        const formGroup = input.closest('.floating-label');
        if (!formGroup) return;

        formGroup.classList.remove('focused');
    }

    validateInput(input) {
        const formGroup = input.closest('.floating-label');
        if (!formGroup) return;

        let isValid = true;
        let message = '';

        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(input.value);
            message = isValid ? '' : 'Please enter a valid email address';
        }

        // Password validation
        if (input.type === 'password' && input.value) {
            if (input.id === 'registerPassword') {
                isValid = input.value.length >= 8;
                message = isValid ? '' : 'Password must be at least 8 characters';
            }
        }

        // Confirm password validation
        if (input.id === 'registerConfirmPassword' && input.value) {
            const passwordInput = document.getElementById('registerPassword');
            isValid = passwordInput && input.value === passwordInput.value;
            message = isValid ? '' : 'Passwords do not match';
        }

        this.showInputValidation(formGroup, isValid, message);
    }

    showInputValidation(formGroup, isValid, message) {
        formGroup.classList.toggle('invalid', !isValid);
        formGroup.classList.toggle('valid', isValid && formGroup.querySelector('input').value);

        // Remove existing validation message
        const existingMessage = formGroup.querySelector('.validation-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Add validation message if invalid
        if (!isValid && message) {
            const validationEl = document.createElement('div');
            validationEl.className = 'validation-message';
            validationEl.textContent = message;
            formGroup.appendChild(validationEl);
            
            // Animate in
            validationEl.style.animation = 'slideInUp 0.3s ease-out';
        }
    }

    setupCopyButtons() {
        const copyButtons = document.querySelectorAll('.copy-btn');
        
        copyButtons.forEach(button => {
            button.addEventListener('click', async (e) => {
                e.preventDefault();
                const textToCopy = button.dataset.copy;
                
                try {
                    await navigator.clipboard.writeText(textToCopy);
                    this.showCopySuccess(button);
                } catch (err) {
                    // Fallback for older browsers
                    this.fallbackCopy(textToCopy);
                    this.showCopySuccess(button);
                }
            });
        });
    }

    showCopySuccess(button) {
        const originalIcon = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i>';
        button.style.color = 'var(--accent-success)';
        
        // Create floating notification
        const notification = document.createElement('div');
        notification.className = 'copy-notification';
        notification.textContent = 'Copied!';
        document.body.appendChild(notification);
        
        const rect = button.getBoundingClientRect();
        notification.style.left = rect.left + rect.width / 2 + 'px';
        notification.style.top = rect.top - 10 + 'px';
        
        // Animate notification
        setTimeout(() => notification.classList.add('show'), 10);
        
        // Reset button
        setTimeout(() => {
            button.innerHTML = originalIcon;
            button.style.color = '';
            notification.remove();
        }, 2000);
    }

    fallbackCopy(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }

    setupFormAnimations() {
        const forms = document.querySelectorAll('.login-form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(form);
            });
        });
    }

    handleFormSubmit(form) {
        const submitBtn = form.querySelector('.btn-enhanced');
        if (!submitBtn) return;

        // Add loading state
        this.setButtonLoading(submitBtn, true);
        
        // Simulate form processing
        setTimeout(() => {
            // Call original form handler
            if (form.id === 'loginForm' && window.loginPage) {
                window.loginPage.handleLogin();
            } else if (form.id === 'registerForm' && window.loginPage) {
                window.loginPage.handleRegister();
            }
            
            this.setButtonLoading(submitBtn, false);
        }, 1000);
    }

    setButtonLoading(button, isLoading) {
        button.classList.toggle('loading', isLoading);
        button.disabled = isLoading;
    }

    setupLoadingStates() {
        // Override original login/register methods to add loading states
        if (window.loginPage) {
            const originalHandleLogin = window.loginPage.handleLogin.bind(window.loginPage);
            const originalHandleRegister = window.loginPage.handleRegister.bind(window.loginPage);
            
            window.loginPage.handleLogin = () => {
                const submitBtn = document.querySelector('#loginForm .btn-enhanced');
                this.setButtonLoading(submitBtn, true);
                
                setTimeout(() => {
                    const result = originalHandleLogin();
                    if (!result) {
                        this.setButtonLoading(submitBtn, false);
                    }
                }, 100);
            };
            
            window.loginPage.handleRegister = () => {
                const submitBtn = document.querySelector('#registerForm .btn-enhanced');
                this.setButtonLoading(submitBtn, true);
                
                setTimeout(() => {
                    originalHandleRegister();
                    this.setButtonLoading(submitBtn, false);
                }, 100);
            };
        }
    }

    setupMicroInteractions() {
        // Hover effects for social buttons
        const socialButtons = document.querySelectorAll('.social-btn');
        socialButtons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.createHoverEffect(button);
            });
        });

        // Input focus effects
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                this.createFocusRipple(input);
            });
        });

        // Password toggle animation
        const passwordToggles = document.querySelectorAll('.password-toggle');
        passwordToggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                this.animatePasswordToggle(toggle);
            });
        });
    }

    createRippleEffect(element) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        element.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }

    createHoverEffect(element) {
        element.style.animation = 'buttonHover 0.3s ease-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 300);
    }

    createFocusRipple(input) {
        const formGroup = input.closest('.form-group');
        if (!formGroup) return;

        const ripple = document.createElement('div');
        ripple.className = 'focus-ripple';
        formGroup.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 1000);
    }

    animatePasswordToggle(toggle) {
        const icon = toggle.querySelector('i');
        if (!icon) return;

        icon.style.animation = 'iconSpin 0.3s ease-out';
        setTimeout(() => {
            icon.style.animation = '';
        }, 300);
    }

    setupSuccessAnimations() {
        // Override showMessage to add animations
        if (window.loginPage) {
            const originalShowMessage = window.loginPage.showMessage.bind(window.loginPage);
            
            window.loginPage.showMessage = (message, type = 'info') => {
                originalShowMessage(message, type);
                
                const messageEl = document.getElementById('loginMessage');
                if (messageEl && type === 'success') {
                    this.createSuccessAnimation(messageEl);
                }
            };
        }
    }

    createSuccessAnimation(element) {
        // Add success particles
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                this.createSuccessParticle(element);
            }, i * 100);
        }
    }

    createSuccessParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'success-particle';
        particle.innerHTML = '✨';
        
        const rect = container.getBoundingClientRect();
        particle.style.left = rect.left + Math.random() * rect.width + 'px';
        particle.style.top = rect.top + rect.height / 2 + 'px';
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 2000);
    }
}

// Add enhanced CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOutDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes inputFocusGlow {
        0% { box-shadow: 0 0 0 0 rgba(0, 212, 255, 0.4); }
        50% { box-shadow: 0 0 0 8px rgba(0, 212, 255, 0.2); }
        100% { box-shadow: 0 0 0 0 rgba(0, 212, 255, 0); }
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes buttonHover {
        0% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-2px) scale(1.02); }
        100% { transform: translateY(-1px) scale(1.01); }
    }
    
    @keyframes iconSpin {
        0% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(180deg) scale(1.1); }
        100% { transform: rotate(360deg) scale(1); }
    }
    
    .ripple-effect {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            width: 200px;
            height: 200px;
            margin-left: -100px;
            margin-top: -100px;
            opacity: 0;
        }
    }
    
    .focus-ripple {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: 12px;
        background: radial-gradient(circle, rgba(0, 212, 255, 0.1) 0%, transparent 70%);
        animation: focusRipple 1s ease-out;
        pointer-events: none;
    }
    
    @keyframes focusRipple {
        0% {
            transform: scale(0.8);
            opacity: 0;
        }
        50% {
            transform: scale(1.05);
            opacity: 1;
        }
        100% {
            transform: scale(1);
            opacity: 0;
        }
    }
    
    .copy-notification {
        position: fixed;
        background: var(--accent-success);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.875rem;
        font-weight: 600;
        z-index: 10000;
        transform: translate(-50%, -100%);
        opacity: 0;
        transition: all 0.3s ease;
        pointer-events: none;
    }
    
    .copy-notification.show {
        opacity: 1;
        transform: translate(-50%, -150%);
    }
    
    .success-particle {
        position: fixed;
        font-size: 1.5rem;
        z-index: 10000;
        animation: particleFloat 2s ease-out forwards;
        pointer-events: none;
    }
    
    @keyframes particleFloat {
        0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) rotate(360deg);
        }
    }
    
    .validation-message {
        color: var(--accent-secondary);
        font-size: 0.8rem;
        margin-top: 0.5rem;
        font-weight: 500;
    }
    
    .floating-label.invalid input {
        border-color: var(--accent-secondary) !important;
        box-shadow: 0 0 0 4px rgba(255, 107, 107, 0.1) !important;
    }
    
    .floating-label.valid input {
        border-color: var(--accent-success) !important;
        box-shadow: 0 0 0 4px rgba(81, 207, 102, 0.1) !important;
    }
`;
document.head.appendChild(style);

// Initialize enhanced login functionality
document.addEventListener('DOMContentLoaded', () => {
    window.enhancedLogin = new EnhancedLoginPage();
});

// Export for external use
window.EnhancedLoginPage = EnhancedLoginPage;