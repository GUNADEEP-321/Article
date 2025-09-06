// Article Page Script - Enhanced version with script_new.js integration
document.addEventListener('DOMContentLoaded', function() {
    // Configuration
    const config = {
        useNewScript: typeof window.TechBlogNew !== 'undefined',
        animationDuration: 300,
        debounceDelay: 300
    };

    // State Management
    const state = {
        currentArticle: null,
        relatedArticles: [],
        allArticles: [],
        likedArticles: JSON.parse(localStorage.getItem('likedArticles')) || [],
        scrollPosition: 0,
        isLoading: false
    };

    // DOM Elements
    const elements = {
        articleDetails: document.getElementById('articleDetails'),
        loadingState: document.getElementById('loadingState'),
        errorState: document.getElementById('errorState'),
        backToHome: document.getElementById('backToHome'),
        backToHomeError: document.getElementById('backToHomeError'),
        likeBtn: document.getElementById('likeBtn'),
        shareBtn: document.getElementById('shareBtn'),
        shareOptions: document.querySelector('.share-options'),
        prevArticleBtn: document.getElementById('prevArticleBtn'),
        nextArticleBtn: document.getElementById('nextArticleBtn'),
        relatedArticlesGrid: document.getElementById('relatedArticlesGrid'),
        articleContent: document.getElementById('articleContent'),
        articleTags: document.getElementById('articleTags'),
        themeToggle: document.getElementById('themeToggle'),
        menuToggle: document.getElementById('menuToggle'),
        searchBtn: document.getElementById('searchBtn'),
        searchOverlay: document.getElementById('searchOverlay'),
        closeSearch: document.getElementById('closeSearch'),
        searchInput: document.getElementById('searchInput'),
        searchResults: document.getElementById('searchResults'),
        backToTopBtn: document.getElementById('backToTop')
    };

    // Initialize the application
    function init() {
        loadThemePreference();
        loadArticle();
        setupEventListeners();
        
        if (config.useNewScript) {
            initializeNewScriptComponents();
        }
    }

    // Initialize components from script_new.js if available
    function initializeNewScriptComponents() {
        try {
            if (window.TechBlogNew.initArticlePage) {
                window.TechBlogNew.initArticlePage({
                    elements,
                    state,
                    config,
                    helpers: {
                        formatNumber,
                        showNotification,
                        debounce
                    }
                });
            }
        } catch (error) {
            console.error('Error initializing new script components:', error);
            config.useNewScript = false;
        }
    }

    // Load article data
    function loadArticle() {
        const urlParams = new URLSearchParams(window.location.search);
        const articleId = parseInt(urlParams.get('id'));

        // Try to get article from session storage first
        const articleContext = JSON.parse(sessionStorage.getItem('articleContext'));
        
        if (articleContext && articleContext.article && articleContext.article.id === articleId) {
            state.currentArticle = articleContext.article;
            displayArticle(state.currentArticle);
            loadRelatedArticles(state.currentArticle);
            restoreScrollPosition(articleContext);
        } else {
            // Load articles based on which script is active
            if (config.useNewScript && window.TechBlogNew.getArticleData) {
                state.allArticles = window.TechBlogNew.getArticleData();
            } else {
                generateArticlesData();
            }
            
            const article = state.allArticles.find(a => a.id === articleId);
            
            if (article) {
                state.currentArticle = article;
                displayArticle(article);
                loadRelatedArticles(article);
            } else {
                showErrorState();
            }
        }
    }

    // Generate articles data (fallback if script_new.js not available)
    function generateArticlesData() {
        const categories = ['technology', 'programming', 'ai', 'webdev', 'mobile'];
        const authors = [
            'Sarah Chen', 'Alex Rodriguez', 'Emma Thompson', 'Michael Kim', 'Lisa Wang',
            'David Johnson', 'Maria Garcia', 'James Wilson', 'Anna Lee', 'Robert Brown'
        ];
        const titles = [
            'The Future of Artificial Intelligence in 2025',
            'Building Scalable Web Applications',
            'Machine Learning Algorithms Guide',
            'React vs Vue: Which to Choose?',
            'Edge Computing in IoT Applications'
        ];
        const excerpts = [
            'Explore the latest developments in technology',
            'Learn how to build robust applications',
            'Understand machine learning applications',
            'Compare popular JavaScript frameworks',
            'Discover edge computing innovations'
        ];

        state.allArticles = [];
        for (let i = 0; i < 1000; i++) {
            const category = categories[i % categories.length];
            const author = authors[i % authors.length];
            const title = titles[i % titles.length] + ' #' + (i + 1);
            const excerpt = excerpts[i % excerpts.length];
            const date = new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
            
            state.allArticles.push({
                id: i + 1,
                title,
                excerpt,
                category,
                date,
                readTime: Math.floor(Math.random() * 10) + 3,
                author,
                authorAvatar: `https://randomuser.me/api/portraits/med/${i % 2 === 0 ? 'men' : 'women'}/${i % 99}.jpg`,
                image: `https://picsum.photos/800/400?random=${i+1}`,
                views: Math.floor(Math.random() * 100000),
                likes: Math.floor(Math.random() * 10000),
                comments: Math.floor(Math.random() * 500),
                trending: i % 20 === 0
            });
        }
    }

    // Display article
    function displayArticle(article) {
        const date = new Date(article.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Update DOM elements
        document.getElementById('articleTitle').textContent = article.title;
        document.getElementById('articleCategory').textContent = article.category;
        document.getElementById('articleDate').textContent = date;
        document.getElementById('articleReadTime').textContent = `${article.readTime} min read`;
        document.getElementById('articleImage').src = article.image;
        document.getElementById('articleImage').alt = article.title;
        document.getElementById('authorAvatar').src = article.authorAvatar;
        document.getElementById('authorName').textContent = article.author;
        document.getElementById('articleViews').textContent = formatNumber(article.views);
        document.getElementById('articleLikes').textContent = formatNumber(article.likes);
        document.getElementById('articleComments').textContent = formatNumber(article.comments);
        document.getElementById('articleLead').textContent = article.excerpt;

        // Update like button
        updateLikeButton(article.id);

        // Generate content
        if (config.useNewScript && window.TechBlogNew.generateArticleContent) {
            window.TechBlogNew.generateArticleContent(article, elements.articleContent);
        } else {
            generateArticleContent(article);
        }

        // Generate tags
        generateTags(article);

        // Update document title
        document.title = `${article.title} - TechBlog`;

        // Show content
        elements.loadingState.style.display = 'none';
        elements.articleDetails.style.display = 'block';
    }

    // Generate article content (fallback)
    function generateArticleContent(article) {
        elements.articleContent.innerHTML = `
            <p>${article.excerpt}</p>
            <h2>About This Article</h2>
            <p>This comprehensive guide explores ${article.title.toLowerCase()} in depth, covering both fundamental concepts and advanced techniques.</p>
            <h2>Key Features</h2>
            <ul class="feature-list">
                <li>Detailed explanation of core concepts</li>
                <li>Practical examples and use cases</li>
                <li>Best practices and optimization tips</li>
                <li>Real-world applications</li>
            </ul>
            <h2>Implementation</h2>
            <p>Here's a basic example of how to implement this technology:</p>
            <div class="code-block">
                <pre><code>// Sample code implementation
function example() {
    return "This is a sample implementation";
}</code></pre>
            </div>
            <h2>Conclusion</h2>
            <p>${article.title} represents an important advancement in ${article.category}. By understanding these concepts, you'll be better equipped to leverage this technology in your own projects.</p>
        `;
    }

    // Generate tags for article
    function generateTags(article) {
        elements.articleTags.innerHTML = '';
        const tags = [
            article.category,
            'tech',
            '2025',
            article.author.split(' ')[0].toLowerCase(),
            getRandomTag()
        ];

        tags.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = 'tag';
            tagElement.textContent = tag;
            elements.articleTags.appendChild(tagElement);
        });
    }

    // Helper function to get random tag
    function getRandomTag() {
        const tags = ['innovation', 'trends', 'guide', 'tutorial'];
        return tags[Math.floor(Math.random() * tags.length)];
    }

    // Load related articles
    function loadRelatedArticles(article) {
        elements.relatedArticlesGrid.innerHTML = '';
        
        state.relatedArticles = state.allArticles
            .filter(a => a.category === article.category && a.id !== article.id)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);
        
        if (state.relatedArticles.length === 0) {
            state.relatedArticles = state.allArticles
                .filter(a => a.id !== article.id)
                .sort(() => 0.5 - Math.random())
                .slice(0, 3);
        }
        
        state.relatedArticles.forEach(article => {
            const articleCard = createArticleCard(article);
            elements.relatedArticlesGrid.appendChild(articleCard);
        });
    }

    // Create article card
    function createArticleCard(article) {
        const card = document.createElement('div');
        card.className = 'article-card';
        card.dataset.category = article.category;

        const date = new Date(article.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        card.innerHTML = `
            <img src="${article.image}" alt="${article.title}" class="article-image" loading="lazy">
            <div class="article-content">
                <div class="article-meta">
                    <span class="article-category">${article.category}</span>
                    <span class="article-date">${date}</span>
                    <span class="article-read-time">${article.readTime} min read</span>
                </div>
                <h3 class="article-title">${article.title}</h3>
                <p class="article-excerpt">${article.excerpt}</p>
                <div class="article-footer">
                    <div class="article-stats">
                        <span class="stat">
                            <i class="fas fa-eye"></i>
                            ${formatNumber(article.views)}
                        </span>
                        <span class="stat">
                            <i class="fas fa-heart"></i>
                            ${formatNumber(article.likes)}
                        </span>
                        <span class="stat">
                            <i class="fas fa-comment"></i>
                            ${formatNumber(article.comments)}
                        </span>
                    </div>
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            sessionStorage.setItem('articleContext', JSON.stringify({
                article,
                relatedArticles: state.relatedArticles,
                scrollPosition: window.scrollY
            }));
            window.location.href = `article.html?id=${article.id}`;
        });

        return card;
    }

    // Update like button state
    function updateLikeButton(articleId) {
        if (state.likedArticles.includes(articleId)) {
            elements.likeBtn.classList.add('active');
            elements.likeBtn.querySelector('i').style.color = '#ff6b6b';
        } else {
            elements.likeBtn.classList.remove('active');
            elements.likeBtn.querySelector('i').style.color = '';
        }
    }

    // Show error state
    function showErrorState() {
        elements.loadingState.style.display = 'none';
        elements.articleDetails.style.display = 'none';
        elements.errorState.style.display = 'block';
    }

    // Restore scroll position
    function restoreScrollPosition(context) {
        if (context && context.scrollPosition) {
            setTimeout(() => {
                window.scrollTo(0, context.scrollPosition);
            }, config.animationDuration);
        }
    }

    // Theme functions
    function loadThemePreference() {
        const theme = localStorage.getItem('theme');
        if (theme === 'light') {
            document.body.classList.add('light-theme');
            elements.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.body.classList.add('dark-theme');
            elements.themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }

    function toggleTheme() {
        if (document.body.classList.contains('light-theme')) {
            document.body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark');
            elements.themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light');
            elements.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }

    // Mobile menu toggle
    function toggleMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');
    }

    // Search functionality
    function openSearch() {
        elements.searchOverlay.classList.add('active');
        setTimeout(() => {
            elements.searchInput.focus();
        }, 100);
        document.body.style.overflow = 'hidden';
    }

    function closeSearchOverlay() {
        elements.searchOverlay.classList.remove('active');
        elements.searchInput.value = '';
        elements.searchResults.innerHTML = '';
        document.body.style.overflow = '';
    }

    function handleSearch() {
        const query = elements.searchInput.value.toLowerCase().trim();

        if (query.length < 1) {
            elements.searchResults.innerHTML = '';
            return;
        }

        const results = state.allArticles.filter(article =>
            article.title.toLowerCase().includes(query) ||
            article.excerpt.toLowerCase().includes(query) ||
            article.category.toLowerCase().includes(query)
        ).slice(0, 10);

        displaySearchResults(results);
    }

    function displaySearchResults(results) {
        elements.searchResults.innerHTML = '';

        if (results.length === 0) {
            elements.searchResults.innerHTML = '<p class="no-results">No articles found</p>';
            return;
        }

        results.forEach(article => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.dataset.articleId = article.id;

            resultItem.innerHTML = `
                <img src="${article.image}" alt="${article.title}" class="result-image">
                <div class="result-content">
                    <h4>${article.title}</h4>
                    <p>${article.excerpt.substring(0, 100)}...</p>
                    <span class="result-meta">${article.category}</span>
                </div>
            `;

            resultItem.addEventListener('click', () => {
                closeSearchOverlay();
                sessionStorage.setItem('articleContext', JSON.stringify({
                    article,
                    scrollPosition: 0
                }));
                window.location.href = `article.html?id=${article.id}`;
            });

            elements.searchResults.appendChild(resultItem);
        });
    }

    // Show notification
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, config.animationDuration);
        }, 3000);
    }

    // Scroll handling
    function handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        state.scrollPosition = scrollTop;

        if (scrollTop > 300) {
            elements.backToTopBtn.classList.add('visible');
        } else {
            elements.backToTopBtn.classList.remove('visible');
        }

        const header = document.querySelector('.header');
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // Scroll to top
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Format numbers
    function formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    // Debounce function
    function debounce(func, delay) {
        let timeout;
        return function(...args) {
            const context = this;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), delay);
        };
    }

    // Setup event listeners
    function setupEventListeners() {
        // Navigation
        elements.backToHome.addEventListener('click', () => window.location.href = 'index.html');
        elements.backToHomeError.addEventListener('click', () => window.location.href = 'index.html');

        // Article actions
        elements.likeBtn.addEventListener('click', handleLike);
        elements.shareBtn.addEventListener('click', toggleShareOptions);
        elements.prevArticleBtn.addEventListener('click', navigateToPreviousArticle);
        elements.nextArticleBtn.addEventListener('click', navigateToNextArticle);

        // UI elements
        elements.themeToggle.addEventListener('click', toggleTheme);
        elements.menuToggle.addEventListener('click', toggleMobileMenu);
        elements.backToTopBtn.addEventListener('click', scrollToTop);

        // Search functionality
        elements.searchBtn.addEventListener('click', openSearch);
        elements.closeSearch.addEventListener('click', closeSearchOverlay);
        elements.searchInput.addEventListener('input', debounce(handleSearch, config.debounceDelay));
        
        // Close share options when clicking outside
        document.addEventListener('click', (e) => {
            if (!elements.shareBtn.contains(e.target) && !elements.shareOptions.contains(e.target)) {
                elements.shareOptions.classList.remove('active');
            }
        });

        // Setup share options
        document.querySelectorAll('.share-option').forEach(option => {
            option.addEventListener('click', handleShareOptionClick);
        });

        // Scroll event
        window.addEventListener('scroll', handleScroll);

        // Initialize any additional listeners from new script
        if (config.useNewScript && window.TechBlogNew.setupAdditionalListeners) {
            window.TechBlogNew.setupAdditionalListeners(elements, state);
        }
    }

    // Event handler functions
    function handleLike() {
        if (!state.currentArticle) return;
        
        const articleId = state.currentArticle.id;
        const index = state.likedArticles.indexOf(articleId);
        
        if (index === -1) {
            state.likedArticles.push(articleId);
            state.currentArticle.likes += 1;
        } else {
            state.likedArticles.splice(index, 1);
            state.currentArticle.likes -= 1;
        }
        
        document.getElementById('articleLikes').textContent = formatNumber(state.currentArticle.likes);
        updateLikeButton(articleId);
        localStorage.setItem('likedArticles', JSON.stringify(state.likedArticles));
    }

    function toggleShareOptions() {
        elements.shareOptions.classList.toggle('active');
    }

    function handleShareOptionClick(e) {
        e.preventDefault();
        elements.shareOptions.classList.remove('active');
        
        if (this.classList.contains('copy-link')) {
            navigator.clipboard.writeText(window.location.href)
                .then(() => showNotification('Link copied to clipboard!', 'success'))
                .catch(() => showNotification('Failed to copy link', 'error'));
        } else {
            const shareUrl = encodeURIComponent(window.location.href);
            const shareText = encodeURIComponent(`Check out: ${state.currentArticle.title}`);
            let url = '';
            
            if (this.classList.contains('twitter')) {
                url = `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`;
            } else if (this.classList.contains('facebook')) {
                url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
            } else if (this.classList.contains('linkedin')) {
                url = `https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareText}`;
            }
            
            if (url) window.open(url, '_blank', 'width=600,height=400');
        }
    }

    function navigateToPreviousArticle() {
        if (!state.currentArticle) return;
        
        const currentIndex = state.allArticles.findIndex(a => a.id === state.currentArticle.id);
        const prevArticle = state.allArticles[currentIndex - 1] || state.allArticles[state.allArticles.length - 1];
        
        navigateToArticle(prevArticle);
    }

    function navigateToNextArticle() {
        if (!state.currentArticle) return;
        
        const currentIndex = state.allArticles.findIndex(a => a.id === state.currentArticle.id);
        const nextArticle = state.allArticles[currentIndex + 1] || state.allArticles[0];
        
        navigateToArticle(nextArticle);
    }

    function navigateToArticle(article) {
        sessionStorage.setItem('articleContext', JSON.stringify({
            article,
            scrollPosition: 0
        }));
        window.location.href = `article.html?id=${article.id}`;
    }

    // Initialize the application
    init();
});