/**
 * TechBlog Reading History & Bookmarks System
 * Manages user reading history, bookmarks, and reading statistics
 * Integrates with user authentication for personalized experience
 */

class ReadingHistoryManager {
    constructor() {
        this.currentUser = null;
        this.readingHistory = [];
        this.bookmarks = [];
        this.readingStats = {
            totalArticlesRead: 0,
            totalReadingTime: 0,
            averageReadingTime: 0,
            favoriteCategories: [],
            readingStreak: 0
        };
        this.init();
    }

    init() {
        this.loadUserSession();
        this.setupEventListeners();
        this.createBookmarkUI();
        this.trackArticleViews();
        console.log('Reading History Manager initialized');
    }

    loadUserSession() {
        // Wait for auth system to be ready
        if (window.userAuth && window.userAuth.getCurrentUser()) {
            this.currentUser = window.userAuth.getCurrentUser();
            this.loadUserData();
        } else {
            // Retry after a short delay
            setTimeout(() => this.loadUserSession(), 100);
        }
    }

    loadUserData() {
        if (!this.currentUser) return;
        
        this.readingHistory = this.currentUser.stats?.readingHistory || [];
        this.bookmarks = this.currentUser.stats?.bookmarks || [];
        this.updateReadingStats();
        this.updateBookmarkButtons();
    }

    // ==================== READING HISTORY ====================
    
    addToReadingHistory(articleData) {
        if (!this.currentUser) {
            // Store in local storage for anonymous users
            this.addToLocalHistory(articleData);
            return;
        }

        const historyEntry = {
            id: articleData.id,
            title: articleData.title,
            category: articleData.category,
            author: articleData.author,
            readDate: new Date().toISOString(),
            readingTime: articleData.readingTime || 0,
            progress: 100, // Assume full read for now
            url: articleData.url || window.location.href,
            image: articleData.image
        };

        // Remove existing entry if it exists
        this.readingHistory = this.readingHistory.filter(entry => entry.id !== articleData.id);
        
        // Add new entry at the beginning
        this.readingHistory.unshift(historyEntry);
        
        // Limit history to 1000 entries
        if (this.readingHistory.length > 1000) {
            this.readingHistory = this.readingHistory.slice(0, 1000);
        }
        
        this.saveUserData();
        this.updateReadingStats();
        
        console.log('Added to reading history:', articleData.title);
    }

    addToLocalHistory(articleData) {
        let localHistory = JSON.parse(localStorage.getItem('techblog_local_history') || '[]');
        
        const historyEntry = {
            id: articleData.id,
            title: articleData.title,
            category: articleData.category,
            readDate: new Date().toISOString(),
            url: articleData.url || window.location.href
        };
        
        localHistory = localHistory.filter(entry => entry.id !== articleData.id);
        localHistory.unshift(historyEntry);
        
        if (localHistory.length > 100) {
            localHistory = localHistory.slice(0, 100);
        }
        
        localStorage.setItem('techblog_local_history', JSON.stringify(localHistory));
    }

    getReadingHistory(limit = 50) {
        if (this.currentUser) {
            return this.readingHistory.slice(0, limit);
        } else {
            return JSON.parse(localStorage.getItem('techblog_local_history') || '[]').slice(0, limit);
        }
    }

    clearReadingHistory() {
        if (this.currentUser) {
            this.readingHistory = [];
            this.saveUserData();
        } else {
            localStorage.removeItem('techblog_local_history');
        }
        console.log('Reading history cleared');
    }

    // ==================== BOOKMARKS ====================
    
    addBookmark(articleData) {
        if (!this.currentUser) {
            this.addToLocalBookmarks(articleData);
            return { success: false, message: 'Please login to bookmark articles' };
        }

        // Check if already bookmarked
        if (this.isBookmarked(articleData.id)) {
            return { success: false, message: 'Article already bookmarked' };
        }

        const bookmark = {
            id: articleData.id,
            title: articleData.title,
            category: articleData.category,
            author: articleData.author,
            dateBookmarked: new Date().toISOString(),
            url: articleData.url || window.location.href,
            image: articleData.image,
            excerpt: articleData.excerpt,
            readingTime: articleData.readingTime
        };

        this.bookmarks.unshift(bookmark);
        this.saveUserData();
        this.updateBookmarkButtons();
        
        console.log('Article bookmarked:', articleData.title);
        return { success: true, message: 'Article bookmarked successfully!' };
    }

    removeBookmark(articleId) {
        if (!this.currentUser) {
            this.removeFromLocalBookmarks(articleId);
            return { success: false, message: 'Please login to manage bookmarks' };
        }

        const initialLength = this.bookmarks.length;
        this.bookmarks = this.bookmarks.filter(bookmark => bookmark.id !== articleId);
        
        if (this.bookmarks.length < initialLength) {
            this.saveUserData();
            this.updateBookmarkButtons();
            console.log('Bookmark removed:', articleId);
            return { success: true, message: 'Bookmark removed successfully!' };
        }
        
        return { success: false, message: 'Bookmark not found' };
    }

    addToLocalBookmarks(articleData) {
        let localBookmarks = JSON.parse(localStorage.getItem('techblog_local_bookmarks') || '[]');
        
        if (localBookmarks.find(b => b.id === articleData.id)) {
            return;
        }
        
        const bookmark = {
            id: articleData.id,
            title: articleData.title,
            dateBookmarked: new Date().toISOString(),
            url: articleData.url || window.location.href
        };
        
        localBookmarks.unshift(bookmark);
        
        if (localBookmarks.length > 50) {
            localBookmarks = localBookmarks.slice(0, 50);
        }
        
        localStorage.setItem('techblog_local_bookmarks', JSON.stringify(localBookmarks));
    }

    removeFromLocalBookmarks(articleId) {
        let localBookmarks = JSON.parse(localStorage.getItem('techblog_local_bookmarks') || '[]');
        localBookmarks = localBookmarks.filter(bookmark => bookmark.id !== articleId);
        localStorage.setItem('techblog_local_bookmarks', JSON.stringify(localBookmarks));
    }

    isBookmarked(articleId) {
        if (this.currentUser) {
            return this.bookmarks.some(bookmark => bookmark.id === articleId);
        } else {
            const localBookmarks = JSON.parse(localStorage.getItem('techblog_local_bookmarks') || '[]');
            return localBookmarks.some(bookmark => bookmark.id === articleId);
        }
    }

    getBookmarks(limit = 100) {
        if (this.currentUser) {
            return this.bookmarks.slice(0, limit);
        } else {
            return JSON.parse(localStorage.getItem('techblog_local_bookmarks') || '[]').slice(0, limit);
        }
    }

    // ==================== READING STATISTICS ====================
    
    updateReadingStats() {
        if (!this.currentUser || !this.readingHistory.length) return;
        
        this.readingStats.totalArticlesRead = this.readingHistory.length;
        
        // Calculate total reading time
        this.readingStats.totalReadingTime = this.readingHistory.reduce((total, entry) => {
            return total + (entry.readingTime || 0);
        }, 0);
        
        // Calculate average reading time
        this.readingStats.averageReadingTime = this.readingStats.totalReadingTime / this.readingStats.totalArticlesRead;
        
        // Calculate favorite categories
        const categoryCount = {};
        this.readingHistory.forEach(entry => {
            if (entry.category) {
                categoryCount[entry.category] = (categoryCount[entry.category] || 0) + 1;
            }
        });
        
        this.readingStats.favoriteCategories = Object.entries(categoryCount)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([category, count]) => ({ category, count }));
        
        // Calculate reading streak
        this.calculateReadingStreak();
    }

    calculateReadingStreak() {
        if (!this.readingHistory.length) {
            this.readingStats.readingStreak = 0;
            return;
        }
        
        const today = new Date();
        const dates = this.readingHistory.map(entry => {
            const date = new Date(entry.readDate);
            return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
        });
        
        const uniqueDates = [...new Set(dates)].sort((a, b) => b - a);
        
        let streak = 0;
        let currentDate = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
        
        for (let date of uniqueDates) {
            if (date === currentDate || date === currentDate - 24 * 60 * 60 * 1000) {
                streak++;
                currentDate = date - 24 * 60 * 60 * 1000;
            } else {
                break;
            }
        }
        
        this.readingStats.readingStreak = streak;
    }

    // ==================== UI MANAGEMENT ====================
    
    createBookmarkUI() {
        // This will be called to add bookmark buttons to articles
        this.addBookmarkButtonsToArticles();
    }

    addBookmarkButtonsToArticles() {
        // Add bookmark buttons to article cards
        const articleCards = document.querySelectorAll('.article-card, .article-header');
        
        articleCards.forEach(card => {
            if (card.querySelector('.bookmark-btn')) return; // Already has bookmark button
            
            const bookmarkBtn = document.createElement('button');
            bookmarkBtn.className = 'bookmark-btn';
            bookmarkBtn.innerHTML = `
                <i class=\"fas fa-bookmark\"></i>
                <span class=\"bookmark-tooltip\">Bookmark</span>
            `;
            
            // Try to find a good place to insert the bookmark button
            const actionsContainer = card.querySelector('.article-actions, .article-meta');
            if (actionsContainer) {
                actionsContainer.appendChild(bookmarkBtn);
            } else {
                // Create an actions container
                const actions = document.createElement('div');
                actions.className = 'article-actions';
                actions.appendChild(bookmarkBtn);
                card.appendChild(actions);
            }
        });
    }

    updateBookmarkButtons() {
        const bookmarkButtons = document.querySelectorAll('.bookmark-btn');
        
        bookmarkButtons.forEach(btn => {
            const articleCard = btn.closest('.article-card, .article-header');
            if (!articleCard) return;
            
            // Try to get article ID from data attribute or other means
            const articleId = articleCard.dataset.articleId || 
                            articleCard.querySelector('[data-article-id]')?.dataset.articleId;
            
            if (articleId && this.isBookmarked(articleId)) {
                btn.classList.add('bookmarked');
                btn.querySelector('i').className = 'fas fa-bookmark';
                btn.querySelector('.bookmark-tooltip').textContent = 'Remove Bookmark';
            } else {
                btn.classList.remove('bookmarked');
                btn.querySelector('i').className = 'far fa-bookmark';
                btn.querySelector('.bookmark-tooltip').textContent = 'Bookmark';
            }
        });
    }

    // ==================== ARTICLE TRACKING ====================
    
    trackArticleViews() {
        // Track when user views an article
        const isArticlePage = window.location.pathname.includes('article') || 
                            document.querySelector('.article-content, .article-header');
        
        if (isArticlePage) {
            this.trackCurrentArticleView();
        }
    }

    trackCurrentArticleView() {
        // Extract article data from the current page
        const articleData = this.extractArticleDataFromPage();
        
        if (articleData) {
            // Add to reading history after a delay to ensure user actually read it
            setTimeout(() => {
                this.addToReadingHistory(articleData);
            }, 10000); // 10 seconds delay
        }
    }

    extractArticleDataFromPage() {
        // Try to extract article data from the current page
        const titleElement = document.querySelector('h1, .article-title, [data-article-title]');
        const categoryElement = document.querySelector('.article-category, [data-article-category]');
        const authorElement = document.querySelector('.article-author, [data-article-author]');
        const imageElement = document.querySelector('.article-image img, .hero-image img');
        
        if (!titleElement) return null;
        
        return {
            id: this.generateArticleId(titleElement.textContent),
            title: titleElement.textContent.trim(),
            category: categoryElement?.textContent.trim() || 'General',
            author: authorElement?.textContent.trim() || 'TechBlog',
            image: imageElement?.src,
            url: window.location.href,
            readingTime: this.estimateReadingTime()
        };
    }

    generateArticleId(title) {
        // Generate a consistent ID from the article title
        return title.toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-+|-+$/g, '')
                  .substring(0, 50);
    }

    estimateReadingTime() {
        // Estimate reading time based on word count
        const content = document.querySelector('.article-content, .article-body, main');
        if (!content) return 0;
        
        const wordCount = content.textContent.split(/\\s+/).length;
        return Math.ceil(wordCount / 200); // Assuming 200 words per minute
    }

    // ==================== EVENT LISTENERS ====================
    
    setupEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            // Bookmark button clicks
            document.addEventListener('click', (e) => {
                if (e.target.closest('.bookmark-btn')) {
                    this.handleBookmarkClick(e.target.closest('.bookmark-btn'));
                }
                
                // History and bookmarks menu items
                if (e.target.closest('#userHistory')) {
                    e.preventDefault();
                    this.showReadingHistory();
                }
                
                if (e.target.closest('#userBookmarks')) {
                    e.preventDefault();
                    this.showBookmarks();
                }
            });
            
            // Track article clicks for history
            document.addEventListener('click', (e) => {
                const articleLink = e.target.closest('a[href*=\"article\"], .article-card a');
                if (articleLink) {
                    this.trackArticleClick(articleLink);
                }
            });
        });
    }

    handleBookmarkClick(bookmarkBtn) {
        const articleCard = bookmarkBtn.closest('.article-card, .article-header, .article-content');
        if (!articleCard) return;
        
        const articleData = this.extractArticleDataFromCard(articleCard);
        if (!articleData) return;
        
        if (this.isBookmarked(articleData.id)) {
            const result = this.removeBookmark(articleData.id);
            this.showBookmarkMessage(result.message, result.success ? 'success' : 'error');
        } else {
            const result = this.addBookmark(articleData);
            this.showBookmarkMessage(result.message, result.success ? 'success' : 'error');
        }
    }

    extractArticleDataFromCard(card) {
        const titleElement = card.querySelector('.article-title, h2, h3, .card-title');
        const categoryElement = card.querySelector('.article-category, .category-tag');
        const authorElement = card.querySelector('.article-author, .author-name');
        const imageElement = card.querySelector('img');
        const linkElement = card.querySelector('a');
        
        if (!titleElement) return null;
        
        return {
            id: card.dataset.articleId || this.generateArticleId(titleElement.textContent),
            title: titleElement.textContent.trim(),
            category: categoryElement?.textContent.trim() || 'General',
            author: authorElement?.textContent.trim() || 'TechBlog',
            image: imageElement?.src,
            url: linkElement?.href || window.location.href,
            excerpt: card.querySelector('.article-excerpt, .card-text')?.textContent.trim(),
            readingTime: this.extractReadingTime(card)
        };
    }

    extractReadingTime(card) {
        const readingTimeElement = card.querySelector('.reading-time, [data-reading-time]');
        if (readingTimeElement) {
            const match = readingTimeElement.textContent.match(/\\d+/);
            return match ? parseInt(match[0]) : 0;
        }
        return 0;
    }

    trackArticleClick(link) {
        const articleCard = link.closest('.article-card');
        if (articleCard) {
            const articleData = this.extractArticleDataFromCard(articleCard);
            if (articleData) {
                // Add a small delay to track the click
                setTimeout(() => {
                    this.addToReadingHistory(articleData);
                }, 1000);
            }
        }
    }

    // ==================== UI DISPLAY METHODS ====================
    
    showReadingHistory() {
        const history = this.getReadingHistory();
        
        const modal = this.createHistoryModal(history);
        document.body.appendChild(modal);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    showBookmarks() {
        const bookmarks = this.getBookmarks();
        
        const modal = this.createBookmarksModal(bookmarks);
        document.body.appendChild(modal);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    createHistoryModal(history) {
        const modal = document.createElement('div');
        modal.className = 'history-modal';
        modal.innerHTML = `
            <div class=\"history-modal-overlay\">
                <div class=\"history-modal-content\">
                    <div class=\"history-modal-header\">
                        <h2><i class=\"fas fa-history\"></i> Reading History</h2>
                        <button class=\"history-modal-close\">
                            <i class=\"fas fa-times\"></i>
                        </button>
                    </div>
                    <div class=\"history-modal-body\">
                        ${history.length ? this.renderHistoryList(history) : '<p class=\"empty-state\">No reading history yet. Start exploring articles!</p>'}
                    </div>
                </div>
            </div>
        `;
        
        modal.addEventListener('click', (e) => {
            if (e.target.classList.contains('history-modal-overlay') || e.target.closest('.history-modal-close')) {
                modal.remove();
                document.body.style.overflow = '';
            }
        });
        
        return modal;
    }

    createBookmarksModal(bookmarks) {
        const modal = document.createElement('div');
        modal.className = 'bookmarks-modal';
        modal.innerHTML = `
            <div class=\"bookmarks-modal-overlay\">
                <div class=\"bookmarks-modal-content\">
                    <div class=\"bookmarks-modal-header\">
                        <h2><i class=\"fas fa-bookmark\"></i> Bookmarks</h2>
                        <button class=\"bookmarks-modal-close\">
                            <i class=\"fas fa-times\"></i>
                        </button>
                    </div>
                    <div class=\"bookmarks-modal-body\">
                        ${bookmarks.length ? this.renderBookmarksList(bookmarks) : '<p class=\"empty-state\">No bookmarks yet. Bookmark articles to read them later!</p>'}
                    </div>
                </div>
            </div>
        `;
        
        modal.addEventListener('click', (e) => {
            if (e.target.classList.contains('bookmarks-modal-overlay') || e.target.closest('.bookmarks-modal-close')) {
                modal.remove();
                document.body.style.overflow = '';
            }
            
            if (e.target.closest('.remove-bookmark-btn')) {
                const articleId = e.target.closest('.bookmark-item').dataset.articleId;
                this.removeBookmark(articleId);
                e.target.closest('.bookmark-item').remove();
            }
        });
        
        return modal;
    }

    renderHistoryList(history) {
        return `
            <div class=\"history-list\">
                ${history.map(entry => `
                    <div class=\"history-item\" data-article-id=\"${entry.id}\">
                        <div class=\"history-item-content\">
                            <h4><a href=\"${entry.url}\" target=\"_blank\">${entry.title}</a></h4>
                            <div class=\"history-item-meta\">
                                <span class=\"category\">${entry.category}</span>
                                <span class=\"read-date\">${new Date(entry.readDate).toLocaleDateString()}</span>
                                ${entry.readingTime ? `<span class=\"reading-time\">${entry.readingTime} min read</span>` : ''}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    renderBookmarksList(bookmarks) {
        return `
            <div class=\"bookmarks-list\">
                ${bookmarks.map(bookmark => `
                    <div class=\"bookmark-item\" data-article-id=\"${bookmark.id}\">
                        <div class=\"bookmark-item-content\">
                            <h4><a href=\"${bookmark.url}\" target=\"_blank\">${bookmark.title}</a></h4>
                            <div class=\"bookmark-item-meta\">
                                <span class=\"category\">${bookmark.category}</span>
                                <span class=\"bookmark-date\">${new Date(bookmark.dateBookmarked).toLocaleDateString()}</span>
                                ${bookmark.readingTime ? `<span class=\"reading-time\">${bookmark.readingTime} min read</span>` : ''}
                            </div>
                            ${bookmark.excerpt ? `<p class=\"bookmark-excerpt\">${bookmark.excerpt}</p>` : ''}
                        </div>
                        <button class=\"remove-bookmark-btn\" title=\"Remove bookmark\">
                            <i class=\"fas fa-trash\"></i>
                        </button>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // ==================== DATA PERSISTENCE ====================
    
    saveUserData() {
        if (!this.currentUser || !window.userAuth) return;
        
        const updateData = {
            stats: {
                ...this.currentUser.stats,
                readingHistory: this.readingHistory,
                bookmarks: this.bookmarks,
                articlesRead: this.readingStats.totalArticlesRead
            }
        };
        
        window.userAuth.updateProfile(updateData);
    }

    // ==================== UTILITY METHODS ====================
    
    showBookmarkMessage(message, type = 'info') {
        const messageEl = document.createElement('div');
        messageEl.className = `bookmark-message ${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 80px;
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
    
    getReadingStats() {
        return this.readingStats;
    }
    
    refreshUserData() {
        this.currentUser = window.userAuth?.getCurrentUser();
        this.loadUserData();
    }
    
    exportReadingHistory() {
        const data = {
            readingHistory: this.readingHistory,
            bookmarks: this.bookmarks,
            stats: this.readingStats,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `techblog-reading-data-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
    }
}

// Initialize the reading history manager
window.ReadingHistoryManager = ReadingHistoryManager;

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.readingHistoryManager = new ReadingHistoryManager();
    });
} else {
    window.readingHistoryManager = new ReadingHistoryManager();
}

console.log('Reading History & Bookmarks System loaded successfully');