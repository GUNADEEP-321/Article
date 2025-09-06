// Navbar Live Search - YouTube-style search functionality
class NavbarLiveSearch {
    constructor() {
        this.searchInput = document.getElementById('navSearchInput');
        this.searchClear = document.getElementById('searchClear');
        this.searchDropdown = document.getElementById('searchDropdown');
        this.searchResults = [];
        this.debounceTimer = null;
        this.currentQuery = '';
        
        this.init();
    }
    
    init() {
        console.log('🔍 Navbar Live Search initializing...');
        
        // Check if ArticleDatabase is available
        if (!window.ArticleDatabase) {
            console.warn('⚠️ ArticleDatabase not found! Loading basic search functionality.');
            this.useBasicSearch = true;
        }
        
        this.setupEventListeners();
        this.createSearchHistory();
        
        console.log('✅ Navbar Live Search ready');
    }
    
    setupEventListeners() {
        // Search input events
        this.searchInput.addEventListener('input', (e) => {
            this.handleSearchInput(e.target.value);
        });
        
        this.searchInput.addEventListener('focus', () => {
            this.showSearchDropdown();
        });
        
        this.searchInput.addEventListener('keydown', (e) => {
            this.handleKeyNavigation(e);
        });
        
        // Clear button
        this.searchClear.addEventListener('click', () => {
            this.clearSearch();
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar-search')) {
                this.hideSearchDropdown();
            }
        });
        
        // Close dropdown on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideSearchDropdown();
                this.searchInput.blur();
            }
        });
    }
    
    handleSearchInput(query) {
        this.currentQuery = query.trim();
        
        // Show/hide clear button
        if (this.currentQuery) {
            this.searchClear.style.display = 'flex';
        } else {
            this.searchClear.style.display = 'none';
        }
        
        // Debounce search
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
            this.performSearch(this.currentQuery);
        }, 300);
    }
    
    performSearch(query) {
        if (!query) {
            this.showSearchHistory();
            return;
        }
        
        this.showLoadingState();
        
        // Simulate API delay for better UX
        setTimeout(() => {
            let results = [];
            
            if (window.ArticleDatabase) {
                results = this.searchArticles(query);
            } else {
                results = this.getBasicSearchResults(query);
            }
            
            this.displaySearchResults(results, query);
        }, 200);
    }
    
    searchArticles(query) {
        const allArticles = window.ArticleDatabase.getAllArticles();
        const searchTerms = query.toLowerCase().split(' ');
        
        return allArticles.filter(article => {
            const searchableText = `
                ${article.title} 
                ${article.excerpt} 
                ${article.category} 
                ${article.tags.join(' ')} 
                ${article.author.name}
            `.toLowerCase();
            
            return searchTerms.every(term => searchableText.includes(term));
        }).slice(0, 8); // Limit to 8 results
    }
    
    getBasicSearchResults(query) {
        // Basic search results when ArticleDatabase is not available
        const basicResults = [
            {
                id: 'sample-1',
                title: `${query} in Modern Web Development`,
                category: 'Web Development',
                readTime: '5 min read',
                excerpt: `Learn about ${query} and its applications...`
            },
            {
                id: 'sample-2',
                title: `Understanding ${query} Fundamentals`,
                category: 'Technology',
                readTime: '8 min read',
                excerpt: `A comprehensive guide to ${query}...`
            }
        ];
        
        return basicResults;
    }
    
    displaySearchResults(results, query) {
        if (results.length === 0) {
            this.showNoResults(query);
            return;
        }
        
        const resultsHTML = results.map(article => this.createSearchResultHTML(article, query)).join('');
        
        this.searchDropdown.innerHTML = `
            <div class="search-results-header">
                <span class="results-count">${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"</span>
            </div>
            ${resultsHTML}
        `;
        
        this.showSearchDropdown();
        this.addResultClickHandlers();
    }
    
    createSearchResultHTML(article, query) {
        const highlightedTitle = this.highlightSearchTerms(article.title, query);
        
        return `
            <div class="search-result-item" data-article-id="${article.id}">
                <div class="search-result-icon">
                    <i class="fas fa-file-alt"></i>
                </div>
                <div class="search-result-content">
                    <div class="search-result-title">${highlightedTitle}</div>
                    <div class="search-result-meta">
                        <span class="search-result-category">${article.category}</span>
                        <span>${article.readTime || '5 min read'}</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    highlightSearchTerms(text, query) {
        if (!query) return text;
        
        const searchTerms = query.toLowerCase().split(' ');
        let highlightedText = text;
        
        searchTerms.forEach(term => {
            const regex = new RegExp(`(${term})`, 'gi');
            highlightedText = highlightedText.replace(regex, '<mark>$1</mark>');
        });
        
        return highlightedText;
    }
    
    showLoadingState() {
        this.searchDropdown.innerHTML = `
            <div class="search-loading">
                <i class="fas fa-spinner"></i>
                Searching...
            </div>
        `;
        this.showSearchDropdown();
    }
    
    showNoResults(query) {
        this.searchDropdown.innerHTML = `
            <div class="search-no-results">
                <i class="fas fa-search"></i>
                <div>No articles found for "${query}"</div>
                <div style="font-size: 0.8rem; margin-top: 0.5rem; opacity: 0.7;">
                    Try different keywords or browse our categories
                </div>
            </div>
        `;
        this.showSearchDropdown();
    }
    
    createSearchHistory() {
        this.searchHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    }
    
    showSearchHistory() {
        if (this.searchHistory.length === 0) {
            this.searchDropdown.innerHTML = `
                <div class="search-suggestions">
                    <div class="suggestions-header">Popular searches</div>
                    <div class="search-result-item" data-search="web development 2025">
                        <div class="search-result-icon">
                            <i class="fas fa-fire"></i>
                        </div>
                        <div class="search-result-content">
                            <div class="search-result-title">Web Development 2025</div>
                        </div>
                    </div>
                    <div class="search-result-item" data-search="artificial intelligence">
                        <div class="search-result-icon">
                            <i class="fas fa-brain"></i>
                        </div>
                        <div class="search-result-content">
                            <div class="search-result-title">Artificial Intelligence</div>
                        </div>
                    </div>
                    <div class="search-result-item" data-search="react javascript">
                        <div class="search-result-icon">
                            <i class="fab fa-react"></i>
                        </div>
                        <div class="search-result-content">
                            <div class="search-result-title">React JavaScript</div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            const historyHTML = this.searchHistory.slice(0, 5).map(term => `
                <div class="search-result-item" data-search="${term}">
                    <div class="search-result-icon">
                        <i class="fas fa-history"></i>
                    </div>
                    <div class="search-result-content">
                        <div class="search-result-title">${term}</div>
                    </div>
                </div>
            `).join('');
            
            this.searchDropdown.innerHTML = `
                <div class="search-suggestions">
                    <div class="suggestions-header">Recent searches</div>
                    ${historyHTML}
                </div>
            `;
        }
        
        this.showSearchDropdown();
        this.addResultClickHandlers();
    }
    
    addResultClickHandlers() {
        const resultItems = this.searchDropdown.querySelectorAll('.search-result-item');
        
        resultItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                const articleId = item.dataset.articleId;
                const searchTerm = item.dataset.search;
                
                if (articleId) {
                    // Navigate to article
                    this.navigateToArticle(articleId);
                    this.addToSearchHistory(this.currentQuery);
                } else if (searchTerm) {
                    // Fill search input with suggestion
                    this.searchInput.value = searchTerm;
                    this.handleSearchInput(searchTerm);
                }
            });
        });
    }
    
    navigateToArticle(articleId) {
        // Add search term to history
        if (this.currentQuery) {
            this.addToSearchHistory(this.currentQuery);
        }
        
        // Hide dropdown
        this.hideSearchDropdown();
        
        // Navigate to article
        if (window.location.pathname.includes('article.html')) {
            // We're already on article page, just load new article
            if (window.ArticleLoader) {
                window.ArticleLoader.loadSpecificArticle(articleId);
            }
        } else {
            // Navigate to article page
            window.location.href = `article.html?id=${articleId}`;
        }
    }
    
    addToSearchHistory(term) {
        if (!term || this.searchHistory.includes(term)) return;
        
        this.searchHistory.unshift(term);
        this.searchHistory = this.searchHistory.slice(0, 10); // Keep only 10 recent searches
        localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory));
    }
    
    clearSearch() {
        this.searchInput.value = '';
        this.currentQuery = '';
        this.searchClear.style.display = 'none';
        this.showSearchHistory();
        this.searchInput.focus();
    }
    
    showSearchDropdown() {
        this.searchDropdown.classList.add('active');
    }
    
    hideSearchDropdown() {
        this.searchDropdown.classList.remove('active');
    }
    
    handleKeyNavigation(e) {
        const items = this.searchDropdown.querySelectorAll('.search-result-item');
        const currentActive = this.searchDropdown.querySelector('.search-result-item.active');
        
        let activeIndex = -1;
        if (currentActive) {
            activeIndex = Array.from(items).indexOf(currentActive);
        }
        
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                activeIndex = Math.min(activeIndex + 1, items.length - 1);
                this.setActiveResult(items, activeIndex);
                break;
                
            case 'ArrowUp':
                e.preventDefault();
                activeIndex = Math.max(activeIndex - 1, -1);
                this.setActiveResult(items, activeIndex);
                break;
                
            case 'Enter':
                e.preventDefault();
                if (currentActive) {
                    currentActive.click();
                } else if (this.currentQuery) {
                    // Perform search or navigate to search results page
                    this.addToSearchHistory(this.currentQuery);
                    this.hideSearchDropdown();
                }
                break;
        }
    }
    
    setActiveResult(items, activeIndex) {
        // Remove previous active state
        items.forEach(item => item.classList.remove('active'));
        
        // Set new active state
        if (activeIndex >= 0 && activeIndex < items.length) {
            items[activeIndex].classList.add('active');
            items[activeIndex].scrollIntoView({ block: 'nearest' });
        }
    }
}

// Add CSS for active state and mark highlighting
const style = document.createElement('style');
style.textContent = `
    .search-result-item.active {
        background: var(--bg-secondary) !important;
        outline: 2px solid var(--accent-primary);
    }
    
    .search-results-header {
        padding: 0.75rem 1rem;
        background: var(--bg-secondary);
        border-bottom: 1px solid var(--bg-tertiary);
        font-size: 0.85rem;
        color: var(--text-muted);
        font-weight: 500;
    }
    
    .search-suggestions {
        padding: 0.5rem 0;
    }
    
    .suggestions-header {
        padding: 0.5rem 1rem;
        font-size: 0.8rem;
        color: var(--text-muted);
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    
    mark {
        background: var(--accent-primary);
        color: white;
        padding: 0.1em 0.2em;
        border-radius: 2px;
        font-weight: 600;
    }
    
    .search-dropdown::-webkit-scrollbar {
        width: 6px;
    }
    
    .search-dropdown::-webkit-scrollbar-track {
        background: var(--bg-tertiary);
    }
    
    .search-dropdown::-webkit-scrollbar-thumb {
        background: var(--accent-primary);
        border-radius: 3px;
    }
    
    .search-dropdown::-webkit-scrollbar-thumb:hover {
        background: var(--accent-secondary);
    }
`;
document.head.appendChild(style);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.NavbarLiveSearch = new NavbarLiveSearch();
    });
} else {
    window.NavbarLiveSearch = new NavbarLiveSearch();
}

console.log('🔍 Navbar Live Search system loaded');