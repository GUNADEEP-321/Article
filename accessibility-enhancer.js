// Advanced Accessibility Enhancement System
class AccessibilityEnhancer {
    constructor() {
        this.config = {
            skipLinksEnabled: true,
            focusManagement: true,
            keyboardNavigation: true,
            screenReaderSupport: true
        };
        
        this.focusHistory = [];
        this.currentModalId = null;
        this.announcementRegion = null;
        this.shortcuts = new Map();
        
        this.init();
    }

    init() {
        console.log('♿ Accessibility Enhancer initializing...');
        
        this.createSkipLinks();
        this.setupFocusManagement();
        this.initializeKeyboardNavigation();
        this.setupScreenReaderSupport();
        // Removed accessibility controls panel as requested
        this.enhanceExistingElements();
        this.setupEventListeners();
        
        console.log('✅ Accessibility features activated');
    }

    createSkipLinks() {
        const skipNav = document.createElement('nav');
        skipNav.className = 'skip-nav';
        skipNav.setAttribute('aria-label', 'Skip navigation links');
        
        const skipLinks = [
            { href: '#main-content', text: 'Skip to main content' },
            { href: '#navigation', text: 'Skip to navigation' },
            { href: '#search', text: 'Skip to search' }
        ];
        
        skipLinks.forEach(link => {
            const skipLink = document.createElement('a');
            skipLink.href = link.href;
            skipLink.textContent = link.text;
            skipLink.className = 'skip-link';
            skipNav.appendChild(skipLink);
        });
        
        document.body.insertBefore(skipNav, document.body.firstChild);
        this.ensureSkipTargets();
    }

    ensureSkipTargets() {
        const targets = [
            { id: 'main-content', selector: 'main, .main-content' },
            { id: 'navigation', selector: 'nav, .navbar' },
            { id: 'search', selector: '.search-overlay, #search' }
        ];
        
        targets.forEach(target => {
            if (!document.getElementById(target.id)) {
                const element = document.querySelector(target.selector);
                if (element && !element.id) {
                    element.id = target.id;
                }
            }
        });
    }

    setupFocusManagement() {
        document.addEventListener('focusin', (e) => {
            this.focusHistory.push(e.target);
            if (this.focusHistory.length > 10) {
                this.focusHistory.shift();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab' && this.currentModalId) {
                this.trapFocus(e, this.currentModalId);
            }
        });
    }

    trapFocus(e, modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        const focusableElements = modal.querySelectorAll(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }

    initializeKeyboardNavigation() {
        this.setupKeyboardShortcuts();
        this.enhanceKeyboardInteraction();
        this.setupArrowNavigation();
    }

    setupKeyboardShortcuts() {
        const shortcuts = [
            { keys: ['Alt', 's'], action: () => this.focusSearch(), description: 'Focus search' },
            { keys: ['Alt', 'm'], action: () => this.focusMainContent(), description: 'Focus main content' },
            { keys: ['Escape'], action: () => this.closeModals(), description: 'Close modals' }
        ];
        
        shortcuts.forEach(shortcut => {
            this.shortcuts.set(shortcut.keys.join('+'), shortcut);
        });
        
        document.addEventListener('keydown', (e) => {
            const keyCombo = this.getKeyCombo(e);
            const shortcut = this.shortcuts.get(keyCombo);
            
            if (shortcut) {
                e.preventDefault();
                shortcut.action();
                this.announce(shortcut.description);
            }
        });
    }

    getKeyCombo(e) {
        const keys = [];
        if (e.ctrlKey) keys.push('Ctrl');
        if (e.altKey) keys.push('Alt');
        if (e.shiftKey) keys.push('Shift');
        keys.push(e.key);
        return keys.join('+');
    }

    enhanceKeyboardInteraction() {
        document.querySelectorAll('[role="button"]:not(button):not(a)').forEach(element => {
            if (!element.hasAttribute('tabindex')) {
                element.setAttribute('tabindex', '0');
            }
            
            element.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    element.click();
                }
            });
        });
    }

    setupArrowNavigation() {
        const grids = document.querySelectorAll('[role="grid"], .articles-grid');
        
        grids.forEach(grid => {
            grid.addEventListener('keydown', (e) => {
                if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                    e.preventDefault();
                    this.navigateGrid(e, grid);
                }
            });
        });
    }

    navigateGrid(e, grid) {
        const items = Array.from(grid.querySelectorAll('[tabindex]:not([tabindex="-1"]), a, button'));
        const currentIndex = items.indexOf(document.activeElement);
        
        if (currentIndex === -1) return;
        
        let newIndex = currentIndex;
        
        switch (e.key) {
            case 'ArrowLeft':
                newIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
                break;
            case 'ArrowRight':
                newIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
                break;
            case 'ArrowUp':
                newIndex = Math.max(0, currentIndex - 3);
                break;
            case 'ArrowDown':
                newIndex = Math.min(items.length - 1, currentIndex + 3);
                break;
        }
        
        if (items[newIndex]) {
            items[newIndex].focus();
        }
    }

    setupScreenReaderSupport() {
        this.createAnnouncementRegion();
        this.addAriaLabels();
        this.setupLiveRegions();
    }

    createAnnouncementRegion() {
        this.announcementRegion = document.createElement('div');
        this.announcementRegion.setAttribute('aria-live', 'polite');
        this.announcementRegion.setAttribute('aria-atomic', 'true');
        this.announcementRegion.className = 'sr-only';
        this.announcementRegion.id = 'announcement-region';
        document.body.appendChild(this.announcementRegion);
    }

    addAriaLabels() {
        // Navigation
        const nav = document.querySelector('nav');
        if (nav && !nav.getAttribute('aria-label')) {
            nav.setAttribute('aria-label', 'Main navigation');
        }
        
        // Search elements
        const searchBtn = document.getElementById('searchBtn');
        if (searchBtn) {
            searchBtn.setAttribute('aria-label', 'Open search');
            searchBtn.setAttribute('aria-expanded', 'false');
        }
        
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.setAttribute('aria-label', 'Search articles');
        }
        
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.setAttribute('aria-label', 'Toggle dark/light theme');
        }
        
        // Menu toggle
        const menuToggle = document.getElementById('menuToggle');
        if (menuToggle) {
            menuToggle.setAttribute('aria-label', 'Toggle navigation menu');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
        
        // Category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            const category = btn.getAttribute('data-category') || 'category';
            btn.setAttribute('aria-label', `Filter by ${category}`);
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', btn.classList.contains('active') ? 'true' : 'false');
        });
    }

    setupLiveRegions() {
        const articlesGrid = document.getElementById('articlesGrid');
        if (articlesGrid) {
            articlesGrid.setAttribute('aria-live', 'polite');
            articlesGrid.setAttribute('aria-label', 'Articles list');
        }
        
        const searchResults = document.getElementById('searchResults');
        if (searchResults) {
            searchResults.setAttribute('aria-live', 'polite');
            searchResults.setAttribute('aria-label', 'Search results');
        }
    }

    createAccessibilityControls() {
        const controlPanel = document.createElement('div');
        controlPanel.className = 'accessibility-controls';
        controlPanel.setAttribute('role', 'region');
        controlPanel.setAttribute('aria-label', 'Accessibility controls');
        
        controlPanel.innerHTML = `
            <button class="accessibility-toggle" aria-label="Toggle accessibility controls">
                <i class="fas fa-universal-access" aria-hidden="true"></i>
            </button>
            <div class="accessibility-panel" id="accessibilityPanel">
                <h3>Accessibility Options</h3>
                <div class="control-group">
                    <label for="fontSize">Font Size</label>
                    <input type="range" id="fontSize" min="14" max="24" value="16" aria-label="Adjust font size">
                    <span id="fontSizeValue">16px</span>
                </div>
                <div class="control-group">
                    <button id="highContrastToggle" aria-pressed="false">High Contrast</button>
                    <button id="reduceMotionToggle" aria-pressed="false">Reduce Motion</button>
                </div>
                <div class="control-group">
                    <button id="resetAccessibility">Reset to Defaults</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(controlPanel);
        this.setupAccessibilityControls();
    }

    setupAccessibilityControls() {
        const toggle = document.querySelector('.accessibility-toggle');
        const panel = document.getElementById('accessibilityPanel');
        
        toggle.addEventListener('click', () => {
            const isOpen = panel.classList.toggle('open');
            toggle.setAttribute('aria-expanded', isOpen.toString());
        });
        
        // Font size control
        const fontSize = document.getElementById('fontSize');
        const fontSizeValue = document.getElementById('fontSizeValue');
        
        fontSize.addEventListener('input', (e) => {
            const size = e.target.value;
            document.documentElement.style.setProperty('--base-font-size', `${size}px`);
            fontSizeValue.textContent = `${size}px`;
            this.announce(`Font size changed to ${size} pixels`);
        });
        
        // High contrast toggle
        const highContrastToggle = document.getElementById('highContrastToggle');
        highContrastToggle.addEventListener('click', () => {
            const isActive = document.body.classList.toggle('high-contrast');
            highContrastToggle.setAttribute('aria-pressed', isActive.toString());
            this.announce(`High contrast mode ${isActive ? 'enabled' : 'disabled'}`);
        });
        
        // Reduce motion toggle
        const reduceMotionToggle = document.getElementById('reduceMotionToggle');
        reduceMotionToggle.addEventListener('click', () => {
            const isActive = document.body.classList.toggle('reduce-motion');
            reduceMotionToggle.setAttribute('aria-pressed', isActive.toString());
            this.announce(`Reduced motion ${isActive ? 'enabled' : 'disabled'}`);
        });
        
        // Reset controls
        const resetBtn = document.getElementById('resetAccessibility');
        resetBtn.addEventListener('click', () => {
            this.resetAccessibilitySettings();
        });
    }

    enhanceExistingElements() {
        this.validateHeadingHierarchy();
        this.enhanceImages();
        this.enhanceLinks();
        this.addLandmarks();
    }

    validateHeadingHierarchy() {
        const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
        headings.forEach(heading => {
            if (!heading.id) {
                heading.id = this.generateHeadingId(heading.textContent);
            }
        });
    }

    generateHeadingId(text) {
        return text.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    enhanceImages() {
        document.querySelectorAll('img').forEach(img => {
            if (!img.hasAttribute('alt')) {
                img.setAttribute('alt', '');
            }
        });
    }

    enhanceLinks() {
        document.querySelectorAll('a').forEach(link => {
            if (link.hostname !== window.location.hostname) {
                if (!link.getAttribute('aria-label') && !link.querySelector('.sr-only')) {
                    const srText = document.createElement('span');
                    srText.className = 'sr-only';
                    srText.textContent = ' (opens in new tab)';
                    link.appendChild(srText);
                }
            }
        });
    }

    addLandmarks() {
        const main = document.querySelector('main');
        if (main && !main.getAttribute('role')) {
            main.setAttribute('role', 'main');
        }
        
        const nav = document.querySelector('nav');
        if (nav && !nav.getAttribute('role')) {
            nav.setAttribute('role', 'navigation');
        }
    }

    setupEventListeners() {
        const searchBtn = document.getElementById('searchBtn');
        const closeSearch = document.getElementById('closeSearch');
        
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.openSearch());
        }
        
        if (closeSearch) {
            closeSearch.addEventListener('click', () => this.closeSearch());
        }
        
        document.addEventListener('click', (e) => {
            if (e.target.matches('.category-btn')) {
                this.handleCategoryChange(e.target);
            }
        });
    }

    openSearch() {
        const searchOverlay = document.getElementById('searchOverlay');
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        if (searchOverlay && searchInput) {
            searchOverlay.style.display = 'block';
            searchOverlay.setAttribute('aria-hidden', 'false');
            searchBtn.setAttribute('aria-expanded', 'true');
            
            setTimeout(() => searchInput.focus(), 100);
            this.announce('Search opened');
        }
    }

    closeSearch() {
        const searchOverlay = document.getElementById('searchOverlay');
        const searchBtn = document.getElementById('searchBtn');
        
        if (searchOverlay) {
            searchOverlay.style.display = 'none';
            searchOverlay.setAttribute('aria-hidden', 'true');
            searchBtn.setAttribute('aria-expanded', 'false');
            searchBtn.focus();
            this.announce('Search closed');
        }
    }

    handleCategoryChange(button) {
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.setAttribute('aria-selected', 'false');
            btn.classList.remove('active');
        });
        
        button.setAttribute('aria-selected', 'true');
        button.classList.add('active');
        
        const category = button.getAttribute('data-category');
        this.announce(`Filtered by ${category}`);
    }

    focusSearch() {
        const searchBtn = document.getElementById('searchBtn');
        if (searchBtn) searchBtn.click();
    }

    focusMainContent() {
        const main = document.getElementById('main-content') || document.querySelector('main');
        if (main) main.focus();
    }

    closeModals() {
        const searchOverlay = document.getElementById('searchOverlay');
        if (searchOverlay && searchOverlay.style.display === 'block') {
            this.closeSearch();
        }
    }

    announce(message) {
        if (this.announcementRegion) {
            this.announcementRegion.textContent = message;
            setTimeout(() => {
                this.announcementRegion.textContent = '';
            }, 1000);
        }
    }

    resetAccessibilitySettings() {
        document.documentElement.style.removeProperty('--base-font-size');
        document.body.classList.remove('high-contrast', 'reduce-motion');
        
        document.getElementById('fontSize').value = '16';
        document.getElementById('fontSizeValue').textContent = '16px';
        
        document.querySelectorAll('#accessibilityPanel button[aria-pressed]').forEach(btn => {
            btn.setAttribute('aria-pressed', 'false');
        });
        
        this.announce('Accessibility settings reset');
    }
}

// Initialize accessibility enhancer
const accessibilityEnhancer = new AccessibilityEnhancer();
window.AccessibilityEnhancer = accessibilityEnhancer;

console.log('♿ Accessibility enhancement system loaded');