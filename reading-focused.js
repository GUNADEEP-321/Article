// Reading-Focused Article Experience
document.addEventListener('DOMContentLoaded', function() {
    console.log('Reading-focused article mode initialized');

    // Simple state management for reading experience
    const readingState = {
        fontSize: 18,
        lineHeight: 1.8,
        isLiked: false,
        isBookmarked: false,
        readingStartTime: Date.now()
    };

    // Essential DOM elements
    const elements = {
        articleContent: document.getElementById('articleContent'),
        likeBtn: document.getElementById('likeBtn'),
        shareBtn: document.getElementById('shareBtn'),
        bookmarkBtn: document.getElementById('bookmarkBtn'),
        progressFill: document.getElementById('progressFill'),
        prevBtn: document.getElementById('prevArticleBtn'),
        nextBtn: document.getElementById('nextArticleBtn')
    };

    // Initialize reading experience
    initializeReading();

    function initializeReading() {
        // Load saved preferences
        loadReadingPreferences();
        
        // Setup essential interactions
        setupEssentialActions();
        
        // Setup reading progress
        setupReadingProgress();
        
        // Setup keyboard shortcuts for reading
        setupReadingShortcuts();
        
        // Track reading session
        trackReadingSession();
        
        console.log('Reading experience ready');
    }

    // Load user reading preferences
    function loadReadingPreferences() {
        const savedFontSize = localStorage.getItem('readingFontSize');
        const savedLineHeight = localStorage.getItem('readingLineHeight');
        
        if (savedFontSize) {
            readingState.fontSize = parseInt(savedFontSize);
            if (elements.articleContent) {
                elements.articleContent.style.fontSize = readingState.fontSize + 'px';
            }
        }
        
        if (savedLineHeight) {
            readingState.lineHeight = parseFloat(savedLineHeight);
            if (elements.articleContent) {
                elements.articleContent.style.lineHeight = readingState.lineHeight;
            }
        }
        
        // Load like/bookmark state
        const articleId = getCurrentArticleId();
        const likedArticles = JSON.parse(localStorage.getItem('likedArticles') || '[]');
        const bookmarkedArticles = JSON.parse(localStorage.getItem('bookmarkedArticles') || '[]');
        
        readingState.isLiked = likedArticles.includes(articleId);
        readingState.isBookmarked = bookmarkedArticles.includes(articleId);
        
        updateButtonStates();
    }

    // Setup essential reading actions
    function setupEssentialActions() {
        // Like button
        if (elements.likeBtn) {
            elements.likeBtn.addEventListener('click', handleLike);
        }
        
        // Share button
        if (elements.shareBtn) {
            elements.shareBtn.addEventListener('click', handleShare);
        }
        
        // Bookmark button
        if (elements.bookmarkBtn) {
            elements.bookmarkBtn.addEventListener('click', handleBookmark);
        }
        
        // Navigation buttons
        if (elements.prevBtn) {
            elements.prevBtn.addEventListener('click', () => navigateArticle('prev'));
        }
        
        if (elements.nextBtn) {
            elements.nextBtn.addEventListener('click', () => navigateArticle('next'));
        }
    }

    // Setup reading progress tracking
    function setupReadingProgress() {
        window.addEventListener('scroll', updateProgress);
        updateProgress(); // Initial update
    }

    function updateProgress() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        
        if (elements.progressFill) {
            elements.progressFill.style.width = Math.min(scrolled, 100) + '%';
        }
    }

    // Setup keyboard shortcuts for reading
    function setupReadingShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Only when not typing
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
            
            switch(e.key) {
                case 'l':
                case 'L':
                    if (elements.likeBtn) elements.likeBtn.click();
                    break;
                case 's':
                case 'S':
                    if (elements.shareBtn) elements.shareBtn.click();
                    break;
                case 'b':
                case 'B':
                    if (elements.bookmarkBtn) elements.bookmarkBtn.click();
                    break;
                case '+':
                case '=':
                    adjustFontSize(2);
                    break;
                case '-':
                case '_':
                    adjustFontSize(-2);
                    break;
                case 'ArrowLeft':
                    if (e.ctrlKey && elements.prevBtn) elements.prevBtn.click();
                    break;
                case 'ArrowRight':
                    if (e.ctrlKey && elements.nextBtn) elements.nextBtn.click();
                    break;
            }
        });
    }

    // Handle like action
    function handleLike() {
        const articleId = getCurrentArticleId();
        let likedArticles = JSON.parse(localStorage.getItem('likedArticles') || '[]');
        
        if (readingState.isLiked) {
            likedArticles = likedArticles.filter(id => id !== articleId);
            readingState.isLiked = false;
            showNotification('Removed from liked articles', 'info');
        } else {
            likedArticles.push(articleId);
            readingState.isLiked = true;
            showNotification('Added to liked articles', 'success');
        }
        
        localStorage.setItem('likedArticles', JSON.stringify(likedArticles));
        updateButtonStates();
    }

    // Handle share action
    function handleShare() {
        const title = document.getElementById('articleTitle')?.textContent || 'Article';
        const url = window.location.href;
        
        if (navigator.share) {
            navigator.share({
                title: title,
                url: url
            }).catch(err => console.log('Share failed:', err));
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(url).then(() => {
                showNotification('Link copied to clipboard!', 'success');
            }).catch(() => {
                showNotification('Failed to copy link', 'error');
            });
        }
    }

    // Handle bookmark action
    function handleBookmark() {
        const articleId = getCurrentArticleId();
        let bookmarkedArticles = JSON.parse(localStorage.getItem('bookmarkedArticles') || '[]');
        
        if (readingState.isBookmarked) {
            bookmarkedArticles = bookmarkedArticles.filter(id => id !== articleId);
            readingState.isBookmarked = false;
            showNotification('Removed from bookmarks', 'info');
        } else {
            bookmarkedArticles.push(articleId);
            readingState.isBookmarked = true;
            showNotification('Added to bookmarks', 'success');
        }
        
        localStorage.setItem('bookmarkedArticles', JSON.stringify(bookmarkedArticles));
        updateButtonStates();
    }

    // Navigate between articles
    function navigateArticle(direction) {
        const currentId = parseInt(getCurrentArticleId());
        let newId;
        
        if (direction === 'prev') {
            newId = currentId > 1 ? currentId - 1 : 1000; // Loop to last
        } else {
            newId = currentId < 1000 ? currentId + 1 : 1; // Loop to first
        }
        
        window.location.href = `article.html?id=${newId}`;
    }

    // Adjust font size for better reading
    function adjustFontSize(change) {
        readingState.fontSize = Math.max(14, Math.min(24, readingState.fontSize + change));
        
        if (elements.articleContent) {
            elements.articleContent.style.fontSize = readingState.fontSize + 'px';
        }
        
        localStorage.setItem('readingFontSize', readingState.fontSize.toString());
        showNotification(`Font size: ${readingState.fontSize}px`, 'info');
    }

    // Update button visual states
    function updateButtonStates() {
        if (elements.likeBtn) {
            elements.likeBtn.classList.toggle('liked', readingState.isLiked);
        }
        
        if (elements.bookmarkBtn) {
            elements.bookmarkBtn.classList.toggle('bookmarked', readingState.isBookmarked);
        }
    }

    // Track reading session for analytics
    function trackReadingSession() {
        // Track when user starts reading
        if (window.trackEvent) {
            window.trackEvent('reading_session', {
                articleId: getCurrentArticleId(),
                startTime: readingState.readingStartTime,
                fontSize: readingState.fontSize
            });
        }
        
        // Track reading completion on page unload
        window.addEventListener('beforeunload', () => {
            const readingTime = Date.now() - readingState.readingStartTime;
            if (window.trackEvent) {
                window.trackEvent('reading_completed', {
                    articleId: getCurrentArticleId(),
                    duration: readingTime
                });
            }
        });
    }

    // Utility functions
    function getCurrentArticleId() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('id') || '1';
    }

    function showNotification(message, type = 'info') {
        // Create simple notification
        const notification = document.createElement('div');
        notification.className = `reading-notification ${type}`;
        notification.textContent = message;
        
        // Styling
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 20px',
            borderRadius: '8px',
            color: 'white',
            fontSize: '14px',
            zIndex: '10000',
            transition: 'all 0.3s ease',
            transform: 'translateX(100%)'
        });
        
        // Type-specific styling
        switch(type) {
            case 'success':
                notification.style.background = '#10b981';
                break;
            case 'error':
                notification.style.background = '#ef4444';
                break;
            case 'info':
            default:
                notification.style.background = '#3b82f6';
                break;
        }
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Enhance reading experience with smooth focus
    function enhanceReadingFocus() {
        // Add subtle focus indicators for reading
        const style = document.createElement('style');
        style.textContent = `
            .reading-focused:focus-within {
                outline: none;
            }
            
            .article-content-text:focus {
                outline: 2px solid var(--accent-primary);
                outline-offset: 4px;
                border-radius: 4px;
            }
            
            .reading-notification {
                font-family: var(--font-primary);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
        `;
        document.head.appendChild(style);
    }

    // Initialize focus enhancements
    enhanceReadingFocus();

    console.log('Reading experience fully loaded with simplified interactions');
});