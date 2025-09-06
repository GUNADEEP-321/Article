// Advanced Search Functionality with Accessibility
class AdvancedSearch {
    constructor() {
        this.searchIndex = new Map();
        this.searchHistory = [];
        this.searchSuggestions = [];
        this.currentQuery = '';
        this.searchFilters = {
            category: 'all',
            difficulty: 'all',
            readTime: 'all'
        };
        
        this.debounceTimeout = null;
        this.maxResults = 50;
        this.currentPage = 1;
        
        this.init();
    }

    init() {
        console.log('🔍 Advanced Search initializing...');
        
        this.buildSearchIndex();
        this.setupSearchUI();
        this.setupEventListeners();
        this.loadSearchHistory();
        
        console.log('✅ Advanced Search ready');
    }

    buildSearchIndex() {
        const articles = [
            {
                id: 1,
                title: "Getting Started with React Hooks",
                excerpt: "Learn the fundamentals of React Hooks and how they revolutionize state management",
                category: "webdev",
                tags: ["react", "hooks", "javascript"],
                author: "Sarah Chen",
                readTime: 8,
                difficulty: "beginner"
            },
            {
                id: 2,
                title: "Machine Learning Fundamentals",
                excerpt: "Understanding the core principles of machine learning and AI",
                category: "ai",
                tags: ["machine learning", "ai", "python"],
                author: "Dr. Alex Kumar",
                readTime: 12,
                difficulty: "intermediate"
            },
            {
                id: 3,
                title: "Advanced CSS Grid Techniques",
                excerpt: "Master CSS Grid with advanced layouts and responsive design patterns",
                category: "webdev",
                tags: ["css", "grid", "layout"],
                author: "Maria Rodriguez",
                readTime: 10,
                difficulty: "advanced"
            }
        ];

        articles.forEach(article => {
            const searchableText = [
                article.title,
                article.excerpt,
                article.author,
                ...article.tags
            ].join(' ').toLowerCase();

            this.searchIndex.set(article.id, {
                ...article,
                searchableText
            });
        });

        this.buildSuggestions();
    }

    buildSuggestions() {
        const suggestions = new Set();
        
        this.searchIndex.forEach(article => {
            article.title.split(' ').forEach(word => {
                if (word.length > 3) {
                    suggestions.add(word.toLowerCase());
                }
            });
            
            article.tags.forEach(tag => {
                suggestions.add(tag.toLowerCase());
            });
        });
        
        this.searchSuggestions = Array.from(suggestions).sort();
    }

    setupSearchUI() {
        const searchOverlay = document.getElementById('searchOverlay');
        if (!searchOverlay) return;

        const searchContent = searchOverlay.querySelector('.search-content');
        if (searchContent) {
            searchContent.innerHTML = `
                <div class="search-header">
                    <h3>Advanced Search</h3>
                    <button class="close-search" id="closeSearch" aria-label="Close search">
                        <i class="fas fa-times" aria-hidden="true"></i>
                    </button>
                </div>
                
                <div class="search-input-wrapper">
                    <i class="fas fa-search" aria-hidden="true"></i>
                    <input type="text" 
                           id="searchInput" 
                           placeholder="Search articles, topics, or authors..."
                           aria-label="Search articles"
                           autocomplete="off">
                </div>
                
                <div class="search-suggestions" id="searchSuggestions" role="listbox" aria-label="Search suggestions"></div>
                
                <div class="search-filters" id="searchFilters">
                    <select id="categoryFilter" aria-label="Filter by category">
                        <option value="all">All Categories</option>
                        <option value="webdev">Web Development</option>
                        <option value="ai">AI & ML</option>
                        <option value="programming">Programming</option>
                    </select>
                    
                    <select id="difficultyFilter" aria-label="Filter by difficulty">
                        <option value="all">All Levels</option>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                    </select>
                    
                    <button class="clear-filters" id="clearFilters">Clear Filters</button>
                </div>
                
                <div class="search-results-header" id="searchResultsHeader">
                    <span class="results-count" id="resultsCount"></span>
                </div>
                
                <div class="search-results" 
                     id="searchResults" 
                     role="region" 
                     aria-live="polite" 
                     aria-label="Search results">
                </div>
                
                <div class="search-history" id="searchHistory">
                    <h4>Recent Searches</h4>
                    <div class="history-items" id="historyItems"></div>
                </div>
            `;
        }
    }

    setupEventListeners() {
        const searchInput = document.getElementById('searchInput');
        const categoryFilter = document.getElementById('categoryFilter');
        const difficultyFilter = document.getElementById('difficultyFilter');
        const clearFilters = document.getElementById('clearFilters');

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });

            searchInput.addEventListener('keydown', (e) => {
                this.handleSearchKeydown(e);
            });
        }

        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.searchFilters.category = e.target.value;
                this.performSearch();
            });
        }

        if (difficultyFilter) {
            difficultyFilter.addEventListener('change', (e) => {
                this.searchFilters.difficulty = e.target.value;
                this.performSearch();
            });
        }

        if (clearFilters) {
            clearFilters.addEventListener('click', () => {
                this.clearFilters();
            });
        }

        const searchSuggestions = document.getElementById('searchSuggestions');
        if (searchSuggestions) {
            searchSuggestions.addEventListener('click', (e) => {
                if (e.target.classList.contains('suggestion-item')) {
                    this.selectSuggestion(e.target.textContent);
                }
            });
        }
    }

    handleSearch(query) {
        this.currentQuery = query.trim();
        
        if (this.debounceTimeout) {
            clearTimeout(this.debounceTimeout);
        }
        
        this.debounceTimeout = setTimeout(() => {
            if (this.currentQuery.length >= 2) {
                this.showSuggestions();
                this.performSearch();
            } else if (this.currentQuery.length === 0) {
                this.clearResults();
                this.showRecentSearches();
            } else {
                this.hideSuggestions();
            }
        }, 300);
    }

    handleSearchKeydown(e) {
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                this.navigateSuggestions(1);
                break;
            case 'ArrowUp':
                e.preventDefault();
                this.navigateSuggestions(-1);
                break;
            case 'Enter':
                e.preventDefault();
                const activeSuggestion = document.querySelector('.suggestion-item.active');
                if (activeSuggestion) {
                    this.selectSuggestion(activeSuggestion.textContent);
                } else {
                    this.performSearch();
                }
                break;
            case 'Escape':
                this.hideSuggestions();
                break;
        }
    }

    showSuggestions() {
        const suggestions = this.getSuggestions(this.currentQuery);
        const suggestionsContainer = document.getElementById('searchSuggestions');
        
        if (!suggestionsContainer || suggestions.length === 0) {
            this.hideSuggestions();
            return;
        }

        suggestionsContainer.innerHTML = suggestions.map((suggestion, index) => `
            <div class="suggestion-item" 
                 role="option" 
                 aria-selected="false"
                 data-index="${index}">
                <i class="fas fa-search" aria-hidden="true"></i>
                <span class="suggestion-text">${this.highlightMatch(suggestion, this.currentQuery)}</span>
            </div>
        `).join('');

        suggestionsContainer.style.display = 'block';
    }

    hideSuggestions() {
        const suggestionsContainer = document.getElementById('searchSuggestions');
        if (suggestionsContainer) {
            suggestionsContainer.style.display = 'none';
        }
    }

    getSuggestions(query) {
        const queryLower = query.toLowerCase();
        return this.searchSuggestions
            .filter(suggestion => suggestion.includes(queryLower))
            .slice(0, 6);
    }

    navigateSuggestions(direction) {
        const suggestions = document.querySelectorAll('.suggestion-item');
        const activeSuggestion = document.querySelector('.suggestion-item.active');
        
        if (suggestions.length === 0) return;
        
        let newIndex = 0;
        
        if (activeSuggestion) {
            const currentIndex = parseInt(activeSuggestion.dataset.index);
            newIndex = currentIndex + direction;
            activeSuggestion.classList.remove('active');
        } else {
            newIndex = direction > 0 ? 0 : suggestions.length - 1;
        }
        
        if (newIndex < 0) newIndex = suggestions.length - 1;
        if (newIndex >= suggestions.length) newIndex = 0;
        
        const newActiveSuggestion = suggestions[newIndex];
        newActiveSuggestion.classList.add('active');
    }

    selectSuggestion(suggestion) {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = suggestion;
            this.currentQuery = suggestion;
            this.hideSuggestions();
            this.performSearch();
            this.addToHistory(suggestion);
        }
    }

    performSearch() {
        if (!this.currentQuery) {
            this.clearResults();
            return;
        }

        const results = this.searchArticles(this.currentQuery);
        const filteredResults = this.applyFilters(results);
        
        this.displayResults(filteredResults);
        this.updateResultsCount(filteredResults.length);
        this.addToHistory(this.currentQuery);
        
        if (window.AccessibilityEnhancer) {
            window.AccessibilityEnhancer.announce(`Found ${filteredResults.length} results`);
        }
    }

    searchArticles(query) {
        const queryLower = query.toLowerCase();
        const results = [];
        
        this.searchIndex.forEach(article => {
            const relevanceScore = this.calculateRelevance(article, queryLower);
            if (relevanceScore > 0) {
                results.push({
                    ...article,
                    relevanceScore
                });
            }
        });
        
        return results.sort((a, b) => b.relevanceScore - a.relevanceScore);
    }

    calculateRelevance(article, query) {
        let score = 0;
        
        if (article.title.toLowerCase().includes(query)) {
            score += 100;
        }
        
        article.tags.forEach(tag => {
            if (tag.toLowerCase().includes(query)) {
                score += 50;
            }
        });
        
        const contentMatches = (article.searchableText.match(new RegExp(query, 'g')) || []).length;
        score += contentMatches * 10;
        
        return score;
    }

    applyFilters(results) {
        return results.filter(article => {
            if (this.searchFilters.category !== 'all' && article.category !== this.searchFilters.category) {
                return false;
            }
            
            if (this.searchFilters.difficulty !== 'all' && article.difficulty !== this.searchFilters.difficulty) {
                return false;
            }
            
            return true;
        });
    }

    displayResults(results) {
        const resultsContainer = document.getElementById('searchResults');
        if (!resultsContainer) return;
        
        if (results.length === 0) {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search" aria-hidden="true"></i>
                    <h3>No results found</h3>
                    <p>Try adjusting your search terms or filters</p>
                </div>
            `;
            return;
        }
        
        resultsContainer.innerHTML = results.map(article => `
            <article class="search-result-item" tabindex="0">
                <div class="result-content">
                    <h3 class="result-title">
                        <a href="article.html?id=${article.id}">
                            ${this.highlightMatch(article.title, this.currentQuery)}
                        </a>
                    </h3>
                    <p class="result-excerpt">
                        ${this.highlightMatch(article.excerpt, this.currentQuery)}
                    </p>
                    <div class="result-meta">
                        <span class="result-author">By ${article.author}</span>
                        <span class="result-category">${article.category}</span>
                        <span class="result-read-time">${article.readTime} min read</span>
                        <span class="result-difficulty">${article.difficulty}</span>
                    </div>
                </div>
            </article>
        `).join('');
    }

    highlightMatch(text, query) {
        if (!query) return text;
        
        const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    }

    updateResultsCount(count) {
        const resultsCount = document.getElementById('resultsCount');
        if (resultsCount) {
            resultsCount.textContent = `${count} result${count !== 1 ? 's' : ''} found`;
        }
    }

    clearFilters() {
        this.searchFilters = {
            category: 'all',
            difficulty: 'all',
            readTime: 'all'
        };
        
        document.getElementById('categoryFilter').value = 'all';
        document.getElementById('difficultyFilter').value = 'all';
        
        this.performSearch();
        
        if (window.AccessibilityEnhancer) {
            window.AccessibilityEnhancer.announce('Filters cleared');
        }
    }

    clearResults() {
        const resultsContainer = document.getElementById('searchResults');
        const resultsCount = document.getElementById('resultsCount');
        
        if (resultsContainer) resultsContainer.innerHTML = '';
        if (resultsCount) resultsCount.textContent = '';
    }

    addToHistory(query) {
        if (!query || this.searchHistory.includes(query)) return;
        
        this.searchHistory.unshift(query);
        this.searchHistory = this.searchHistory.slice(0, 5);
        
        this.saveSearchHistory();
        this.updateHistoryDisplay();
    }

    loadSearchHistory() {
        const saved = localStorage.getItem('techblog_search_history');
        if (saved) {
            this.searchHistory = JSON.parse(saved);
        }
        this.updateHistoryDisplay();
    }

    saveSearchHistory() {
        localStorage.setItem('techblog_search_history', JSON.stringify(this.searchHistory));
    }

    updateHistoryDisplay() {
        const historyItems = document.getElementById('historyItems');
        if (!historyItems) return;
        
        if (this.searchHistory.length === 0) {
            historyItems.innerHTML = '<p class="no-history">No recent searches</p>';
            return;
        }
        
        historyItems.innerHTML = this.searchHistory.map(query => `
            <button class="history-item" data-query="${query}" aria-label="Search for ${query}">
                <i class="fas fa-history" aria-hidden="true"></i>
                <span>${query}</span>
            </button>
        `).join('');
        
        historyItems.addEventListener('click', (e) => {
            if (e.target.classList.contains('history-item') || e.target.closest('.history-item')) {
                const query = e.target.closest('.history-item').dataset.query;
                this.selectSuggestion(query);
            }
        });
    }

    showRecentSearches() {
        const historyContainer = document.getElementById('searchHistory');
        if (historyContainer && this.searchHistory.length > 0) {
            historyContainer.style.display = 'block';
        }
    }
}

// Initialize advanced search
const advancedSearch = new AdvancedSearch();
window.AdvancedSearch = advancedSearch;

console.log('🔍 Advanced search system loaded');