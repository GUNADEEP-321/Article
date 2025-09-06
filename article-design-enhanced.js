// Enhanced Article Design JavaScript - Advanced Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    console.log('Article Design Enhancement initialized');

    // Enhanced State Management
    const articleState = {
        isLoaded: false,
        readingProgress: 0,
        readingStartTime: Date.now(),
        totalReadingTime: 0,
        currentSection: 0,
        fontSize: 16,
        isListening: false,
        speechInstance: null,
        tableOfContents: [],
        scrollSections: []
    };

    // Enhanced DOM Elements
    const enhancedElements = {
        // Progress and Navigation
        progressFill: document.getElementById('progressFill'),
        progressText: document.getElementById('progressText'),
        progressRing: document.querySelector('.progress-ring-circle'),
        tocList: document.getElementById('tocList'),
        tableOfContents: document.getElementById('tableOfContents'),
        
        // Content Areas
        articleContent: document.getElementById('articleContent'),
        articleLead: document.getElementById('articleLead'),
        breadcrumbCategory: document.getElementById('breadcrumbCategory'),
        imageCaption: document.getElementById('imageCaption'),
        
        // Interactive Elements
        printArticle: document.getElementById('printArticle'),
        textToSpeech: document.getElementById('textToSpeech'),
        increaseFontSize: document.getElementById('increaseFontSize'),
        
        // Author and Social
        likeBtn: document.getElementById('likeBtn'),
        bookmarkBtn: document.getElementById('bookmarkBtn'),
        shareBtn: document.getElementById('shareBtn'),
        shareOptions: document.querySelector('.share-options'),
        
        // Sticky Elements
        stickyAuthorBar: document.querySelector('.sticky-author-bar'),
        contentSidebar: document.querySelector('.content-sidebar'),
        
        // Newsletter and Actions
        leadMagnetEmail: document.getElementById('leadMagnetEmail'),
        downloadToolkit: document.getElementById('downloadToolkit')
    };

    // Initialize Enhanced Features
    function initializeEnhancedFeatures() {
        setupReadingProgress();
        generateTableOfContents();
        setupQuickActions();
        setupStickyElements();
        setupSocialFeatures();
        setupNewsletterIntegration();
        setupKeyboardShortcuts();
        setupAccessibilityFeatures();
        setupAnimations();
        
        // Mark as loaded
        articleState.isLoaded = true;
        console.log('Enhanced article features loaded successfully');
    }

    // Reading Progress Tracking
    function setupReadingProgress() {
        const progressRing = enhancedElements.progressRing;
        if (progressRing) {
            const radius = progressRing.r.baseVal.value;
            const circumference = radius * 2 * Math.PI;
            progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
            progressRing.style.strokeDashoffset = circumference;
        }

        // Update progress on scroll
        window.addEventListener('scroll', updateReadingProgress);
        
        // Initial progress update
        updateReadingProgress();
    }

    function updateReadingProgress() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        articleState.readingProgress = Math.min(scrolled, 100);
        
        // Update progress bar
        if (enhancedElements.progressFill) {
            enhancedElements.progressFill.style.width = scrolled + '%';
        }
        
        // Update circular progress
        if (enhancedElements.progressText) {
            enhancedElements.progressText.textContent = Math.round(scrolled) + '%';
        }
        
        if (enhancedElements.progressRing) {
            const radius = enhancedElements.progressRing.r.baseVal.value;
            const circumference = radius * 2 * Math.PI;
            const offset = circumference - (scrolled / 100) * circumference;
            enhancedElements.progressRing.style.strokeDashoffset = offset;
        }
        
        // Update current section highlighting
        updateCurrentSection();
    }

    // Table of Contents Generation
    function generateTableOfContents() {
        if (!enhancedElements.articleContent || !enhancedElements.tocList) return;
        
        const headings = enhancedElements.articleContent.querySelectorAll('h1, h2, h3, h4');
        articleState.tableOfContents = [];
        articleState.scrollSections = [];
        
        if (headings.length === 0) {
            // Generate sample TOC if no headings exist
            generateSampleTOC();
            return;
        }
        
        let tocHTML = '';
        headings.forEach((heading, index) => {
            const id = `section-${index}`;
            heading.id = id;
            
            const tocItem = {
                id: id,
                text: heading.textContent,
                level: parseInt(heading.tagName.charAt(1)),
                element: heading
            };
            
            articleState.tableOfContents.push(tocItem);
            articleState.scrollSections.push(heading.offsetTop);
            
            tocHTML += `
                <li class="toc-item toc-level-${tocItem.level}">
                    <a href="#${id}" class="toc-link" data-section="${index}">
                        ${tocItem.text}
                    </a>
                </li>
            `;
        });
        
        enhancedElements.tocList.innerHTML = tocHTML;
        
        // Setup TOC click handlers
        document.querySelectorAll('.toc-link').forEach(link => {
            link.addEventListener('click', handleTOCClick);
        });
    }

    function generateSampleTOC() {
        const sampleTOC = [
            { text: 'Introduction', level: 2 },
            { text: 'Key Features', level: 2 },
            { text: 'Implementation', level: 2 },
            { text: 'Best Practices', level: 3 },
            { text: 'Common Pitfalls', level: 3 },
            { text: 'Conclusion', level: 2 }
        ];
        
        let tocHTML = '';
        sampleTOC.forEach((item, index) => {
            tocHTML += `
                <li class="toc-item toc-level-${item.level}">
                    <a href="#section-${index}" class="toc-link" data-section="${index}">
                        ${item.text}
                    </a>
                </li>
            `;
        });
        
        enhancedElements.tocList.innerHTML = tocHTML;
    }

    function handleTOCClick(e) {
        e.preventDefault();
        const sectionIndex = parseInt(e.target.dataset.section);
        const targetElement = document.getElementById(`section-${sectionIndex}`);
        
        if (targetElement) {
            targetElement.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        // Update active TOC item
        document.querySelectorAll('.toc-link').forEach(link => {
            link.classList.remove('active');
        });
        e.target.classList.add('active');
    }

    function updateCurrentSection() {
        const scrollTop = window.pageYOffset;
        let currentSection = 0;
        
        for (let i = 0; i < articleState.scrollSections.length; i++) {
            if (scrollTop >= articleState.scrollSections[i] - 100) {
                currentSection = i;
            }
        }
        
        if (currentSection !== articleState.currentSection) {
            articleState.currentSection = currentSection;
            
            // Update TOC highlighting
            document.querySelectorAll('.toc-link').forEach((link, index) => {
                link.classList.toggle('active', index === currentSection);
            });
        }
    }

    // Quick Actions Setup
    function setupQuickActions() {
        // Print functionality
        if (enhancedElements.printArticle) {
            enhancedElements.printArticle.addEventListener('click', handlePrint);
        }
        
        // Text-to-Speech functionality
        if (enhancedElements.textToSpeech) {
            enhancedElements.textToSpeech.addEventListener('click', handleTextToSpeech);
        }
        
        // Font size adjustment
        if (enhancedElements.increaseFontSize) {
            enhancedElements.increaseFontSize.addEventListener('click', handleFontSizeChange);
        }
    }

    function handlePrint() {
        // Create a print-friendly version
        const printWindow = window.open('', '_blank');
        const article = enhancedElements.articleContent;
        const title = document.getElementById('articleTitle')?.textContent || 'Article';
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${title}</title>
                <style>
                    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
                    h1, h2, h3 { color: #333; }
                    p { line-height: 1.6; }
                    .no-print { display: none; }
                </style>
            </head>
            <body>
                <h1>${title}</h1>
                ${article ? article.innerHTML : ''}
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
        
        // Track print action
        if (window.trackEvent) {
            window.trackEvent('article_action', { action: 'print', articleId: getCurrentArticleId() });
        }
    }

    function handleTextToSpeech() {
        if (!window.speechSynthesis) {
            showNotification('Text-to-speech is not supported in your browser', 'error');
            return;
        }
        
        const button = enhancedElements.textToSpeech;
        
        if (articleState.isListening) {
            // Stop speech
            window.speechSynthesis.cancel();
            articleState.isListening = false;
            button.innerHTML = '<i class="fas fa-volume-up"></i><span>Listen</span>';
            button.classList.remove('active');
        } else {
            // Start speech
            const articleText = enhancedElements.articleContent?.textContent || enhancedElements.articleLead?.textContent || '';
            
            if (articleText.trim()) {
                const utterance = new SpeechSynthesisUtterance(articleText);
                utterance.rate = 0.8;
                utterance.pitch = 1;
                
                utterance.onstart = () => {
                    articleState.isListening = true;
                    button.innerHTML = '<i class="fas fa-stop"></i><span>Stop</span>';
                    button.classList.add('active');
                };
                
                utterance.onend = () => {
                    articleState.isListening = false;
                    button.innerHTML = '<i class="fas fa-volume-up"></i><span>Listen</span>';
                    button.classList.remove('active');
                };
                
                utterance.onerror = () => {
                    showNotification('Speech synthesis failed', 'error');
                    handleTextToSpeech(); // Reset button state
                };
                
                window.speechSynthesis.speak(utterance);
                articleState.speechInstance = utterance;
                
                // Track TTS usage
                if (window.trackEvent) {
                    window.trackEvent('article_action', { action: 'text_to_speech', articleId: getCurrentArticleId() });
                }
            } else {
                showNotification('No text content available for speech', 'warning');
            }
        }
    }

    function handleFontSizeChange() {
        const sizes = [14, 16, 18, 20, 22];
        const currentIndex = sizes.indexOf(articleState.fontSize);
        const nextIndex = (currentIndex + 1) % sizes.length;
        
        articleState.fontSize = sizes[nextIndex];
        
        // Apply font size to article content
        if (enhancedElements.articleContent) {
            enhancedElements.articleContent.style.fontSize = articleState.fontSize + 'px';
        }
        
        // Save preference
        localStorage.setItem('preferredFontSize', articleState.fontSize.toString());
        
        // Update button text
        enhancedElements.increaseFontSize.innerHTML = `<i class="fas fa-font"></i><span>${articleState.fontSize}px</span>`;
        
        showNotification(`Font size changed to ${articleState.fontSize}px`, 'success');
    }

    // Sticky Elements Management
    function setupStickyElements() {
        window.addEventListener('scroll', handleStickyElements);
        window.addEventListener('resize', handleStickyElements);
        
        // Initial setup
        handleStickyElements();
    }

    function handleStickyElements() {
        const scrollTop = window.pageYOffset;
        const authorBar = enhancedElements.stickyAuthorBar;
        const sidebar = enhancedElements.contentSidebar;
        
        // Sticky author bar
        if (authorBar) {
            if (scrollTop > 200) {
                authorBar.classList.add('sticky');
            } else {
                authorBar.classList.remove('sticky');
            }
        }
        
        // Floating sidebar
        if (sidebar) {
            const sidebarTop = sidebar.offsetTop;
            const sidebarHeight = sidebar.offsetHeight;
            const windowHeight = window.innerHeight;
            
            if (scrollTop > sidebarTop - 100 && scrollTop < sidebarTop + sidebarHeight - windowHeight) {
                sidebar.classList.add('floating');
            } else {
                sidebar.classList.remove('floating');
            }
        }
    }

    // Social Features Enhancement
    function setupSocialFeatures() {
        // Enhanced like functionality
        if (enhancedElements.likeBtn) {
            enhancedElements.likeBtn.addEventListener('click', handleEnhancedLike);
        }
        
        // Bookmark functionality
        if (enhancedElements.bookmarkBtn) {
            enhancedElements.bookmarkBtn.addEventListener('click', handleBookmark);
        }
        
        // Enhanced share functionality
        if (enhancedElements.shareBtn) {
            enhancedElements.shareBtn.addEventListener('click', handleEnhancedShare);
        }
        
        // Setup share options
        document.querySelectorAll('.share-option').forEach(option => {
            option.addEventListener('click', handleShareOption);
        });
    }

    function handleEnhancedLike() {
        const button = enhancedElements.likeBtn;
        const isLiked = button.classList.contains('liked');
        
        if (isLiked) {
            button.classList.remove('liked');
            button.innerHTML = '<i class="fas fa-heart"></i><span>Like</span>';
            showNotification('Removed from liked articles', 'info');
        } else {
            button.classList.add('liked');
            button.innerHTML = '<i class="fas fa-heart"></i><span>Liked</span>';
            showNotification('Added to liked articles', 'success');
            
            // Add like animation
            createLikeAnimation(button);
        }
        
        // Track like action
        if (window.trackEvent) {
            window.trackEvent('article_action', { 
                action: isLiked ? 'unlike' : 'like', 
                articleId: getCurrentArticleId() 
            });
        }
    }

    function handleBookmark() {
        const button = enhancedElements.bookmarkBtn;
        const isBookmarked = button.classList.contains('bookmarked');
        
        if (isBookmarked) {
            button.classList.remove('bookmarked');
            button.innerHTML = '<i class="fas fa-bookmark"></i><span>Save</span>';
            showNotification('Removed from bookmarks', 'info');
        } else {
            button.classList.add('bookmarked');
            button.innerHTML = '<i class="fas fa-bookmark"></i><span>Saved</span>';
            showNotification('Added to bookmarks', 'success');
        }
        
        // Save to localStorage
        const bookmarks = JSON.parse(localStorage.getItem('bookmarkedArticles') || '[]');
        const articleId = getCurrentArticleId();
        
        if (isBookmarked) {
            const index = bookmarks.indexOf(articleId);
            if (index > -1) bookmarks.splice(index, 1);
        } else {
            if (!bookmarks.includes(articleId)) {
                bookmarks.push(articleId);
            }
        }
        
        localStorage.setItem('bookmarkedArticles', JSON.stringify(bookmarks));
    }

    function handleEnhancedShare() {
        if (navigator.share) {
            // Use native share API if available
            navigator.share({
                title: document.getElementById('articleTitle')?.textContent || 'Article',
                text: document.getElementById('articleLead')?.textContent || '',
                url: window.location.href
            }).catch(err => console.log('Error sharing:', err));
        } else {
            // Toggle share options
            enhancedElements.shareOptions?.classList.toggle('active');
        }
    }

    function handleShareOption(e) {
        e.preventDefault();
        const option = e.currentTarget;
        const title = document.getElementById('articleTitle')?.textContent || 'Article';
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(title);
        
        let shareUrl = '';
        
        if (option.classList.contains('twitter')) {
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        } else if (option.classList.contains('facebook')) {
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        } else if (option.classList.contains('linkedin')) {
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        } else if (option.classList.contains('copy-link')) {
            navigator.clipboard.writeText(window.location.href).then(() => {
                showNotification('Link copied to clipboard!', 'success');
            }).catch(() => {
                showNotification('Failed to copy link', 'error');
            });
            return;
        }
        
        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
        
        // Hide share options
        enhancedElements.shareOptions?.classList.remove('active');
        
        // Track share action
        if (window.trackEvent) {
            window.trackEvent('article_action', { 
                action: 'share', 
                platform: option.className.split(' ')[1],
                articleId: getCurrentArticleId() 
            });
        }
    }

    // Newsletter Integration
    function setupNewsletterIntegration() {
        if (enhancedElements.downloadToolkit && enhancedElements.leadMagnetEmail) {
            enhancedElements.downloadToolkit.addEventListener('click', handleNewsletterSignup);
            
            // Submit on Enter key
            enhancedElements.leadMagnetEmail.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    handleNewsletterSignup();
                }
            });
        }
    }

    function handleNewsletterSignup() {
        const email = enhancedElements.leadMagnetEmail?.value.trim();
        
        if (!email) {
            showNotification('Please enter your email address', 'warning');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate newsletter signup
        enhancedElements.downloadToolkit.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Processing...</span>';
        
        setTimeout(() => {
            // Save email subscription
            localStorage.setItem('emailSubscribed', 'true');
            localStorage.setItem('subscriberEmail', email);
            
            // Show success message
            showNotification('Thanks for subscribing! Check your email for the download link.', 'success');
            
            // Reset form
            enhancedElements.leadMagnetEmail.value = '';
            enhancedElements.downloadToolkit.innerHTML = '<i class="fas fa-check"></i><span>Subscribed!</span>';
            
            // Track subscription
            if (window.trackEvent) {
                window.trackEvent('email', { 
                    type: 'subscribed', 
                    email: email,
                    source: 'lead_magnet'
                });
            }
            
            // Disable form
            enhancedElements.downloadToolkit.disabled = true;
            enhancedElements.leadMagnetEmail.disabled = true;
            
        }, 2000);
    }

    // Keyboard Shortcuts
    function setupKeyboardShortcuts() {
        document.addEventListener('keydown', handleKeyboardShortcuts);
    }

    function handleKeyboardShortcuts(e) {
        // Only activate shortcuts when not typing in input fields
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        switch (e.key) {
            case 'l':
            case 'L':
                if (enhancedElements.likeBtn) {
                    enhancedElements.likeBtn.click();
                }
                break;
            case 's':
            case 'S':
                if (enhancedElements.shareBtn) {
                    enhancedElements.shareBtn.click();
                }
                break;
            case 'p':
            case 'P':
                if (enhancedElements.printArticle) {
                    enhancedElements.printArticle.click();
                }
                break;
            case 't':
            case 'T':
                if (enhancedElements.textToSpeech) {
                    enhancedElements.textToSpeech.click();
                }
                break;
            case 'ArrowUp':
                if (e.ctrlKey) {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
                break;
            case 'ArrowDown':
                if (e.ctrlKey) {
                    e.preventDefault();
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }
                break;
        }
    }

    // Accessibility Features
    function setupAccessibilityFeatures() {
        // Load saved font size preference
        const savedFontSize = localStorage.getItem('preferredFontSize');
        if (savedFontSize) {
            articleState.fontSize = parseInt(savedFontSize);
            if (enhancedElements.articleContent) {
                enhancedElements.articleContent.style.fontSize = articleState.fontSize + 'px';
            }
        }
        
        // Setup focus management
        setupFocusManagement();
        
        // Setup ARIA labels
        setupAriaLabels();
    }

    function setupFocusManagement() {
        // Ensure interactive elements are focusable
        document.querySelectorAll('.quick-action, .toc-link, .share-option').forEach(element => {
            if (!element.hasAttribute('tabindex')) {
                element.setAttribute('tabindex', '0');
            }
        });
    }

    function setupAriaLabels() {
        // Add ARIA labels for better accessibility
        if (enhancedElements.progressText) {
            enhancedElements.progressText.setAttribute('aria-label', 'Reading progress');
        }
        
        if (enhancedElements.tableOfContents) {
            enhancedElements.tableOfContents.setAttribute('aria-label', 'Table of contents');
        }
    }

    // Animation Effects
    function setupAnimations() {
        // Setup intersection observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(handleIntersection, observerOptions);
        
        // Observe animated elements
        document.querySelectorAll('.article-content-text h2, .article-content-text h3, .article-content-text p').forEach(el => {
            observer.observe(el);
        });
    }

    function handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }

    function createLikeAnimation(button) {
        // Create floating hearts animation
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '❤️';
                heart.className = 'floating-heart';
                heart.style.position = 'absolute';
                heart.style.left = button.offsetLeft + Math.random() * 40 + 'px';
                heart.style.top = button.offsetTop + 'px';
                heart.style.pointerEvents = 'none';
                heart.style.fontSize = '20px';
                heart.style.zIndex = '9999';
                heart.style.animation = 'floatUp 2s ease-out forwards';
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    heart.remove();
                }, 2000);
            }, i * 100);
        }
    }

    // Utility Functions
    function getCurrentArticleId() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('id') || '1';
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type} enhanced-notification`;
        notification.innerHTML = `
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto hide
        const autoHideTimeout = setTimeout(() => hideNotification(notification), 5000);
        
        // Manual close
        notification.querySelector('.notification-close').addEventListener('click', () => {
            clearTimeout(autoHideTimeout);
            hideNotification(notification);
        });
    }

    function hideNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }

    function getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    // Add floating heart animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                opacity: 1;
                transform: translateY(0) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translateY(-100px) rotate(360deg);
            }
        }
        
        .enhanced-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            background: var(--bg-card);
            color: var(--text-primary);
            padding: 16px 20px;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            gap: 12px;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 400px;
            border-left: 4px solid var(--accent-primary);
        }
        
        .enhanced-notification.show {
            transform: translateX(0);
        }
        
        .enhanced-notification.notification-success {
            border-left-color: #10b981;
        }
        
        .enhanced-notification.notification-error {
            border-left-color: #ef4444;
        }
        
        .enhanced-notification.notification-warning {
            border-left-color: #f59e0b;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: var(--text-secondary);
            cursor: pointer;
            font-size: 18px;
            padding: 0;
            margin-left: auto;
        }
        
        .animate-in {
            animation: slideInUp 0.6s ease-out;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeEnhancedFeatures);
    } else {
        initializeEnhancedFeatures();
    }

    // Initialize immediately
    initializeEnhancedFeatures();
});