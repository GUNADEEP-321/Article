// Global Variables
let currentPage = 1;
let articlesPerPage = 12;
let currentCategory = 'all';
let currentView = 'grid';
let allArticles = [];
let filteredArticles = [];
let isLoading = false;

// DOM Elements
const articlesGrid = document.getElementById('articlesGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const loadingOverlay = document.getElementById('loadingOverlay');
const backToTopBtn = document.getElementById('backToTop');
const categoryBtns = document.querySelectorAll('.category-btn');
const viewToggles = document.querySelectorAll('.view-toggle');
const exploreBtn = document.getElementById('exploreBtn');
const trendingBtn = document.getElementById('trendingBtn');
const newsletterEmail = document.getElementById('newsletterEmail');
const subscribeBtn = document.getElementById('subscribeBtn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('📻 DOM loaded, starting initialization...');
    
    // Safety: Immediately hide any stuck loading overlays
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.style.display = 'none';
        loadingOverlay.classList.remove('active');
    }
    
    // Verify critical DOM elements exist
    const articlesGrid = document.getElementById('articlesGrid');
    console.log('🔍 DOM elements check:', {
        articlesGrid: !!articlesGrid,
        loadMoreBtn: !!document.getElementById('loadMoreBtn'),
        themeToggle: !!document.getElementById('themeToggle'),
        menuToggle: !!document.getElementById('menuToggle')
    });
    
    if (!articlesGrid) {
        console.error('❌ Critical error: Articles grid not found! Check HTML structure.');
        return;
    }
    
    initializeApp();
});

// Main initialization function
function initializeApp() {
    console.log('🚀 Initializing TechBlog app...');
    
    // Load saved theme preference
    loadThemePreference();

    // Safety: Hide loading overlay in case it's stuck
    setTimeout(() => {
        hideLoading();
    }, 5000); // Force hide after 5 seconds

    showLoading();

    // Generate articles data
    console.log('📊 Generating articles data...');
    generateArticlesData();
    console.log('✅ Generated', allArticles.length, 'articles');

    // Initialize event listeners
    initializeEventListeners();

    // Load initial articles
    console.log('📚 Loading initial articles...');
    loadArticles();

    // Hide loading after a short delay
    setTimeout(() => {
        hideLoading();
        console.log('✅ TechBlog initialization complete!');
    }, 2000);
}

// Generate 1,000,000 articles data
function generateArticlesData() {
    const categories = ['technology', 'programming', 'ai', 'webdev', 'mobile'];
    const authors = [
        'Sarah Chen', 'Alex Rodriguez', 'Emma Thompson', 'Michael Kim', 'Lisa Wang',
        'David Johnson', 'Maria Garcia', 'James Wilson', 'Anna Lee', 'Robert Brown',
        'Jennifer Davis', 'Christopher Miller', 'Amanda Taylor', 'Daniel Anderson',
        'Jessica Martinez', 'Kevin Thompson', 'Rachel White', 'Steven Clark'
    ];
    const titles = [
        'The Future of Artificial Intelligence in 2025',
        'Building Scalable Web Applications with Modern Frameworks',
        'Machine Learning Algorithms: A Comprehensive Guide',
        'React vs Vue: Which Framework Should You Choose?',
        'The Rise of Edge Computing in IoT Applications',
        'Blockchain Technology: Beyond Cryptocurrency',
        'Cybersecurity Best Practices for Developers',
        'Cloud-Native Architecture: Principles and Patterns',
        'Mobile App Development Trends for 2025',
        'Data Science Fundamentals for Beginners',
        'API Design: REST vs GraphQL',
        'DevOps Culture: Building Better Software',
        'The Impact of 5G on Mobile Development',
        'Natural Language Processing in Modern Applications',
        'Microservices Architecture: Benefits and Challenges',
        'Frontend Performance Optimization Techniques',
        'Backend Development with Node.js and Express',
        'Database Design: SQL vs NoSQL',
        'Containerization with Docker and Kubernetes',
        'Progressive Web Apps: The Future of Web Development'
    ];
    const excerpts = [
        'Explore the latest developments in AI technology and how they\'re reshaping industries across the globe in 2025. From machine learning breakthroughs to neural network innovations, discover how artificial intelligence is transforming healthcare, finance, manufacturing, and more. Learn about the ethical considerations, implementation strategies, and future prospects of AI technology.',
        'Learn how to build robust, scalable web applications using modern frameworks and best practices. This comprehensive guide covers architecture patterns, performance optimization, security considerations, and deployment strategies. Master the art of creating applications that can handle millions of users while maintaining excellent performance and reliability.',
        'Dive deep into machine learning algorithms and understand their practical applications in real-world scenarios. Explore supervised and unsupervised learning techniques, neural networks, decision trees, and ensemble methods. Get hands-on experience with popular ML libraries and frameworks while building projects that solve actual business problems.',
        'Compare React and Vue frameworks to make an informed decision for your next project. Analyze performance metrics, learning curves, ecosystem maturity, and community support. Understand the strengths and weaknesses of each framework through practical examples and real-world case studies from successful applications.',
        'Discover how edge computing is revolutionizing IoT applications and improving performance across various industries. Learn about distributed computing architectures, latency reduction techniques, and data processing at the network edge. Explore implementation strategies for smart cities, autonomous vehicles, and industrial IoT systems.',
        'Understand blockchain technology beyond cryptocurrency and its potential applications in supply chain, healthcare, voting systems, and digital identity. Explore consensus mechanisms, smart contracts, and decentralized applications. Learn about security considerations, scalability challenges, and regulatory implications of blockchain adoption.',
        'Implement essential cybersecurity practices to protect your applications and users from evolving threats. Cover secure coding practices, authentication mechanisms, data encryption, and vulnerability assessment. Stay updated with the latest security frameworks, compliance requirements, and incident response strategies.',
        'Master cloud-native architecture principles for building resilient applications that leverage the full power of cloud platforms. Learn about containerization, microservices, serverless computing, and DevOps practices. Understand how to design applications for scalability, fault tolerance, and cost optimization in cloud environments.',
        'Stay ahead with the latest mobile app development trends and technologies for 2025. Explore cross-platform development frameworks, progressive web apps, and native mobile technologies. Learn about user experience design, performance optimization, and app store optimization strategies for successful mobile applications.',
        'Get started with data science fundamentals and practical applications in business intelligence and decision-making. Learn statistical analysis, data visualization, and machine learning techniques. Master popular tools like Python, R, and SQL while working on real datasets and building predictive models.',
        'Compare REST and GraphQL APIs to choose the right approach for your project requirements. Understand the advantages and disadvantages of each approach, performance considerations, and implementation strategies. Learn about API design best practices, security measures, and documentation standards.',
        'Embrace DevOps culture to build better, faster, and more reliable software through automation and collaboration. Learn about continuous integration, continuous deployment, infrastructure as code, and monitoring strategies. Understand how to implement DevOps practices in your organization for improved software delivery.',
        'See how 5G technology is impacting mobile development in 2025 and beyond, enabling new possibilities for applications and user experiences. Explore edge computing integration, IoT connectivity, and enhanced mobile capabilities. Learn about the opportunities and challenges of developing for 5G networks.',
        'Apply natural language processing in your modern applications to create intelligent user interfaces and automated content analysis. Learn about text preprocessing, sentiment analysis, language translation, and chatbot development. Explore popular NLP libraries and frameworks for building conversational AI systems.',
        'Explore the benefits and challenges of microservices architecture for building scalable and maintainable distributed systems. Learn about service decomposition, inter-service communication, data management, and deployment strategies. Understand when to use microservices and how to avoid common pitfalls.',
        'Optimize frontend performance with proven techniques for faster loading times and better user experience. Learn about code splitting, lazy loading, image optimization, and caching strategies. Master performance monitoring tools and techniques for identifying and resolving performance bottlenecks.',
        'Develop robust backends with Node.js and Express for building scalable server-side applications. Learn about middleware, routing, database integration, and API development. Understand security best practices, error handling, and performance optimization for production-ready backend systems.',
        'Understand the differences between SQL and NoSQL databases to make informed decisions for your data storage needs. Compare relational and document databases, analyze performance characteristics, and learn about data modeling strategies. Explore use cases for different database types and migration considerations.',
        'Leverage Docker and Kubernetes for containerization and orchestration of modern applications. Learn about container lifecycle management, deployment strategies, and scaling techniques. Master the tools and practices needed for implementing containerized applications in production environments.',
        'Build the next generation of web apps with Progressive Web App technology for enhanced user experiences across all devices. Learn about service workers, offline functionality, push notifications, and app-like features. Understand how to create web applications that compete with native mobile apps.'
    ];
    allArticles = [];
    for (let i = 0; i < 1000000; i++) {
        const category = categories[i % categories.length];
        const author = authors[i % authors.length];
        const title = titles[i % titles.length] + ' #' + (i + 1);
        const excerpt = excerpts[i % excerpts.length];
        const date = new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
        allArticles.push({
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
    filteredArticles = [...allArticles];
}

// Generate unique title variations
function generateUniqueTitle(baseTitle, index) {
    const variations = [
        `${baseTitle} - Part ${Math.floor(index / 1000) + 1}`,
        `${baseTitle}: Complete Guide ${index}`,
        `${baseTitle} - Advanced Techniques`,
        `${baseTitle} for Beginners`,
        `${baseTitle}: Best Practices`,
        `${baseTitle} - Deep Dive`,
        `${baseTitle}: Practical Examples`,
        `${baseTitle} - Industry Insights`,
        `${baseTitle}: Expert Tips`,
        `${baseTitle} - Case Studies`
    ];

    return variations[index % variations.length];
}

// Generate unique excerpt variations
function generateUniqueExcerpt(baseExcerpt, index) {
    const variations = [
        `${baseExcerpt} This comprehensive guide covers everything you need to know.`,
        `${baseExcerpt} Learn from real-world examples and practical implementations.`,
        `${baseExcerpt} Discover advanced techniques and optimization strategies.`,
        `${baseExcerpt} Perfect for developers at all skill levels.`,
        `${baseExcerpt} Explore industry best practices and proven methodologies.`,
        `${baseExcerpt} Get hands-on experience with step-by-step tutorials.`,
        `${baseExcerpt} Understand the fundamentals and advanced concepts.`,
        `${baseExcerpt} Master the latest tools and technologies.`,
        `${baseExcerpt} Build scalable and maintainable applications.`,
        `${baseExcerpt} Stay ahead of the competition with cutting-edge knowledge.`
    ];

    return variations[index % variations.length];
}

// Generate random date within the last year
function generateRandomDate() {
    const now = new Date();
    const pastDate = new Date(now.getTime() - Math.random() * 365 * 24 * 60 * 60 * 1000);
    return pastDate.toISOString().split('T')[0];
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

// Initialize event listeners
function initializeEventListeners() {
    // Check for missing elements and handle gracefully
    console.log('🔧 Initializing event listeners...');
    console.log('Articles grid found:', !!articlesGrid);
    console.log('Load more button found:', !!loadMoreBtn);
    
    // Load more button
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreArticles);
    } else {
        console.warn('⚠️ Load more button not found');
    }

    // Search functionality (fallback for older search system)
    if (searchBtn) {
        searchBtn.addEventListener('click', openSearch);
    }
    if (closeSearch) {
        closeSearch.addEventListener('click', closeSearchOverlay);
    }
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300)); // Debounced search
        searchInput.addEventListener('keydown', handleSearchKeydown);
    }

    // Theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
        console.log('✅ Theme toggle event listener added');
    } else {
        console.warn('⚠️ Theme toggle button not found');
    }

    // Mobile menu
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMobileMenu);
        console.log('✅ Mobile menu toggle event listener added');
    } else {
        console.warn('⚠️ Mobile menu toggle button not found');
    }

    // Category filters
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => filterByCategory(btn.dataset.category));
    });

    // View toggles
    viewToggles.forEach(toggle => {
        toggle.addEventListener('click', () => changeView(toggle.dataset.view));
    });

    // Hero buttons
    exploreBtn.addEventListener('click', () => {
        document.querySelector('.articles-section').scrollIntoView({ behavior: 'smooth' });
    });

    trendingBtn.addEventListener('click', () => {
        filterByCategory('trending');
        document.querySelector('.articles-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Newsletter subscription
    subscribeBtn.addEventListener('click', handleNewsletterSubscription);

    // Back to top
    backToTopBtn.addEventListener('click', scrollToTop);

    // Scroll events
    window.addEventListener('scroll', handleScroll);

    // Close search on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
            closeSearchOverlay();
        }
    });

    // Close search on overlay click
    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            closeSearchOverlay();
        }
    });
}

// Loading functions
function showLoading() {
    if (loadingOverlay) {
        loadingOverlay.style.display = 'flex';
        loadingOverlay.classList.add('active');
        updateLoadingText();
    }
}

function hideLoading() {
    if (loadingOverlay) {
        loadingOverlay.classList.remove('active');
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
        }, 300);
    }
}

function updateLoadingText() {
    const loadingTexts = [
        'Loading amazing content...',
        'Preparing your tech journey...',
        'Setting up the perfect experience...',
        'Almost ready...',
        'Welcome to TechBlog!'
    ];

    const loadingText = document.querySelector('.loading-text');
    let currentIndex = 0;

    const interval = setInterval(() => {
        if (loadingOverlay.classList.contains('active')) {
            loadingText.textContent = loadingTexts[currentIndex];
            currentIndex = (currentIndex + 1) % loadingTexts.length;
        } else {
            clearInterval(interval);
        }
    }, 800);
}

// Load articles with skeleton loading
function loadArticles() {
    console.log('📚 Loading articles...', {
        isLoading,
        articlesGrid: !!articlesGrid,
        allArticles: allArticles.length,
        filteredArticles: filteredArticles.length,
        currentPage,
        articlesPerPage
    });
    
    if (isLoading) {
        console.log('🔄 Already loading, skipping...');
        return;
    }
    
    if (!articlesGrid) {
        console.error('❌ Articles grid element not found!');
        return;
    }

    isLoading = true;
    showSkeletonLoading();

    setTimeout(() => {
        const startIndex = (currentPage - 1) * articlesPerPage;
        const endIndex = startIndex + articlesPerPage;
        const articlesToShow = filteredArticles.slice(startIndex, endIndex);
        
        console.log('📊 Articles to show:', {
            startIndex,
            endIndex,
            articlesToShow: articlesToShow.length,
            filteredTotal: filteredArticles.length
        });

        if (currentPage === 1) {
            articlesGrid.innerHTML = '';
            if (articlesToShow.length === 0) {
                articlesGrid.innerHTML = '<p class="no-results">No articles found for this category.</p>';
                if (loadMoreBtn) loadMoreBtn.style.display = 'none';
                hideSkeletonLoading();
                isLoading = false;
                console.log('⚠️ No articles to show');
                return; // Exit if no articles
            }
        }

        articlesToShow.forEach((article, index) => {
            try {
                const articleCard = createArticleCard(article);
                articleCard.classList.add('newly-loaded'); // Add class for animation
                articlesGrid.appendChild(articleCard);
                console.log(`✅ Added article ${index + 1}/${articlesToShow.length}: ${article.title}`);
            } catch (error) {
                console.error('❌ Error creating article card:', error, article);
            }
        });

        // Update load more button
        if (loadMoreBtn) {
            if (endIndex >= filteredArticles.length) {
                loadMoreBtn.style.display = 'none';
            } else {
                loadMoreBtn.style.display = 'flex';
            }
        }

        hideSkeletonLoading();
        isLoading = false;
        
        console.log('✅ Articles loaded successfully:', articlesGrid.children.length, 'cards in grid');

        // Add animation to new cards
        animateNewCards('.newly-loaded'); // Animate only newly added cards
    }, 800);
}

// Show skeleton loading
function showSkeletonLoading() {
    const skeletonCards = [];
    for (let i = 0; i < articlesPerPage; i++) {
        skeletonCards.push(createSkeletonCard());
    }

    if (currentPage === 1) {
        articlesGrid.innerHTML = '';
    }

    skeletonCards.forEach(card => {
        articlesGrid.appendChild(card);
    });
}

// Hide skeleton loading
function hideSkeletonLoading() {
    const skeletonCards = articlesGrid.querySelectorAll('.skeleton-card');
    skeletonCards.forEach(card => {
        card.remove();
    });
}

// Create skeleton card
function createSkeletonCard() {
    const card = document.createElement('div');
    card.className = 'skeleton-card';
    card.innerHTML = `
        <div class="skeleton-image skeleton"></div>
        <div class="skeleton-content">
            <div class="skeleton-title skeleton"></div>
            <div class="skeleton-text skeleton"></div>
            <div class="skeleton-text skeleton"></div>
            <div class="skeleton-text skeleton"></div>
        </div>
    `;
    return card;
}

// Create article card
function createArticleCard(article) {
    const card = document.createElement('div');
    card.className = `article-card ${currentView === 'list' ? 'list-view' : ''}`;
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

    // Add click event
    card.addEventListener('click', (event) => {
        // If the click is on the expand button/icon, open modal
        if (event.target.classList.contains('expand-article') || event.target.closest('.expand-article')) {
            showArticleDetails(article);
        } else {
            // Otherwise, navigate to article.html directly
            sessionStorage.setItem('currentArticle', JSON.stringify(article));
            window.location.href = `article.html?id=${article.id}`;
        }
    });

    return card;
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

// Load more articles
function loadMoreArticles() {
    currentPage++;
    loadArticles();
}

// Filter by category
function filterByCategory(category) {
    currentCategory = category;
    currentPage = 1;

    // Update active category button
    categoryBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });

    // Filter articles
    if (category === 'all') {
        filteredArticles = [...allArticles];
    } else if (category === 'trending') {
        filteredArticles = allArticles.filter(article => article.trending);
    } else {
        filteredArticles = allArticles.filter(article => article.category === category);
    }

    // Load filtered articles
    loadArticles();

    // Scroll to articles section
    document.querySelector('.articles-section').scrollIntoView({ behavior: 'smooth' });
}

// Change view (grid/list)
function changeView(view) {
    currentView = view;

    // Update active view toggle
    viewToggles.forEach(toggle => {
        toggle.classList.remove('active');
        if (toggle.dataset.view === view) {
            toggle.classList.add('active');
        }
    });

    // Update articles grid
    const cards = articlesGrid.querySelectorAll('.article-card');
    cards.forEach(card => {
        if (view === 'list') {
            card.classList.add('list-view');
        } else {
            card.classList.remove('list-view');
        }
    });
}

// Search functionality
function openSearch() {
    searchOverlay.classList.add('active');
    setTimeout(() => {
        searchInput.focus();
    }, 100);
    document.body.style.overflow = 'hidden';
}

function closeSearchOverlay() {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
    document.body.style.overflow = '';
}

function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();

    if (query.length < 1) {
        searchResults.innerHTML = '';
        return;
    }

    const results = allArticles.filter(article =>
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        (query === 'ai' && article.category === 'ai') ||
        (query === 'artificial intelligence' && article.category === 'ai')
    ).slice(0, 10);

    displaySearchResults(results);
}

function handleSearchKeydown(e) {
    if (e.key === 'Enter' && searchResults.children.length > 0) {
        const firstResult = searchResults.firstElementChild;
        if (firstResult) {
            const articleId = parseInt(firstResult.dataset.articleId);
            const article = allArticles.find(a => a.id === articleId);
            if (article) {
                showArticleDetails(article);
                closeSearchOverlay();
            }
        }
    }
}

function displaySearchResults(results) {
    searchResults.innerHTML = '';

    if (results.length === 0) {
        searchResults.innerHTML = '<p class="no-results">No articles found</p>';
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
            // First close the search overlay
            closeSearchOverlay();
            
            // Then show the modal with a slight delay
            setTimeout(() => {
                const modal = createArticleModal(article);
                document.body.appendChild(modal);
                // Use requestAnimationFrame for smooth animation
                requestAnimationFrame(() => {
                    modal.classList.add('active');
                });
            }, 300);
        });

        searchResults.appendChild(resultItem);
    });
}

function createArticleModal(article) {
    const modal = document.createElement('div');
    modal.className = 'article-modal';
    modal.style.zIndex = '9999'; // Ensure modal is on top

    const date = new Date(article.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">
                    <i class="fas fa-times"></i>
                </button>
                <img src="${article.image}" alt="${article.title}" class="modal-image">
                <div class="modal-body">
                    <div class="modal-meta">
                        <span class="modal-category">${article.category}</span>
                        <span class="modal-date">${date}</span>
                        <span class="modal-read-time">${article.readTime} min read</span>
                    </div>
                    <h1 class="modal-title">${article.title}</h1>
                    <div class="modal-content-text">
                        <p>${article.excerpt}</p>
                        <p>This is a detailed article about ${article.title.toLowerCase()}.</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Add event listeners for closing
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');

    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    };

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    return modal;
}

// Robust dark/light mode toggle
function loadThemePreference() {
    console.log('🎨 Loading theme preference...');
    const theme = localStorage.getItem('theme') || 'dark'; // Default to dark
    
    if (theme === 'light') {
        document.body.classList.add('light-theme');
        document.body.classList.remove('dark-theme');
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    } else {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }
    
    console.log('✅ Theme loaded:', theme);
}

function setLightTheme() {
    document.body.classList.add('light-theme');
    document.body.classList.remove('dark-theme');
    localStorage.setItem('theme', 'light');
    if (themeToggle) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    console.log('☀️ Switched to light theme');
}

function setDarkTheme() {
    document.body.classList.add('dark-theme');
    document.body.classList.remove('light-theme');
    localStorage.setItem('theme', 'dark');
    if (themeToggle) {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    console.log('🌙 Switched to dark theme');
}

function toggleTheme() {
    console.log('🔄 Toggling theme...');
    if (document.body.classList.contains('light-theme')) {
        setDarkTheme();
    } else {
        setLightTheme();
    }
}

// Enhanced mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const navOverlay = document.getElementById('navOverlay');
    const menuToggle = document.getElementById('menuToggle');
    
    // Toggle menu and overlay
    const isActive = navMenu.classList.contains('active');
    
    if (isActive) {
        // Close menu
        navMenu.classList.remove('active');
        navOverlay.classList.remove('active');
        menuToggle.classList.remove('active');
        document.body.style.overflow = '';
        
        // Update accessibility attributes
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
    } else {
        // Open menu
        navMenu.classList.add('active');
        navOverlay.classList.add('active');
        menuToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Update accessibility attributes
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Close navigation menu');
    }
    
    // Close mobile menu when clicking on overlay
    navOverlay.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navOverlay.classList.remove('active');
        menuToggle.classList.remove('active');
        document.body.style.overflow = '';
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navOverlay.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = '';
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation menu');
        });
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navOverlay.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = '';
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation menu');
            menuToggle.focus(); // Return focus to menu button
        }
    });
}

// Newsletter subscription
function handleNewsletterSubscription() {
    const email = newsletterEmail.value.trim();

    if (!email || !isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Simulate subscription
    showNotification('Thank you for subscribing!', 'success');
    newsletterEmail.value = '';
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Scroll handling
function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Back to top button
    if (scrollTop > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }

    // Header background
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

// Show article details (modal)
function showArticleDetails(article) {
    const modal = document.createElement('div');
    modal.className = 'article-modal';
    modal.style.zIndex = '9999'; // Ensure modal is on top

    const date = new Date(article.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">
                    <i class="fas fa-times"></i>
                </button>
                <img src="${article.image}" alt="${article.title}" class="modal-image">
                <div class="modal-body">
                    <div class="modal-meta">
                        <span class="modal-category">${article.category}</span>
                        <span class="modal-date">${date}</span>
                        <span class="modal-read-time">${article.readTime} min read</span>
                    </div>
                    <h1 class="modal-title">${article.title}</h1>
                    <div class="modal-content-text">
                        <p>${article.excerpt}</p>
                        <p>This is a detailed article about ${article.title.toLowerCase()}. The content would include comprehensive information, code examples, best practices, and real-world applications.</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                        <h2>Key Takeaways</h2>
                        <ul>
                            <li>Understanding the fundamentals of ${article.category}</li>
                            <li>Best practices for implementation</li>
                            <li>Common pitfalls to avoid</li>
                            <li>Real-world applications and examples</li>
                        </ul>
                        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    </div>
                    <div class="modal-actions">
                        <button class="btn btn-primary">
                            <i class="fas fa-heart"></i>
                            <span>Like Article</span>
                        </button>
                        <button class="btn btn-secondary">
                            <i class="fas fa-share"></i>
                            <span>Share</span>
                        </button>
                        <button class="btn btn-secondary">
                            <i class="fas fa-bookmark"></i>
                            <span>Bookmark</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');

    // Function to close modal and clean up
    const closeModalAndCleanup = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
            document.removeEventListener('keydown', closeModalOnEscape);
        }, 300);
    };

    // Event listener for Escape key
    const closeModalOnEscape = (e) => {
        if (e.key === 'Escape') {
            closeModalAndCleanup();
        }
    };
    document.addEventListener('keydown', closeModalOnEscape);

    // Event listener for close button
    closeBtn.addEventListener('click', closeModalAndCleanup);

    // Event listener for overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeModalAndCleanup();
        }
    });

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

// Animate new cards
function animateNewCards(selector = '.article-card') { // Default to all if no selector specified
    const cards = articlesGrid.querySelectorAll(selector);
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            if (card.classList.contains('newly-loaded')) { // Only remove if it was just added
                card.classList.remove('newly-loaded');
            }
        }, index * 100);
    });
}

// Add CSS for additional components
const additionalStyles = `
    /* Article Modal */
    .article-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 3000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--spacing-md);
    }

    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: var(--bg-overlay);
        backdrop-filter: blur(10px);
    }

    .modal-content {
        position: relative;
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        max-width: 800px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: var(--shadow-xl);
        transform: scale(0.95);
        opacity: 0;
        transition: transform 0.3s ease-out, opacity 0.3s ease-out;
    }

    .article-modal.active .modal-content {
        transform: scale(1);
        opacity: 1;
    }
    
    .modal-close {
        position: absolute;
        top: var(--spacing-md);
        right: var(--spacing-md);
        background: var(--bg-overlay);
        border: none;
        color: var(--text-primary);
        width: 40px;
        height: 40px;
        border-radius: 50%;
        cursor: pointer;
        z-index: 10;
        transition: all var(--transition-normal);
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .modal-close:hover {
        background: var(--accent-primary);
        transform: scale(1.1);
    }

    .modal-image {
        width: 100%;
        height: 300px;
        object-fit: cover;
        border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    }

    .modal-body {
        padding: var(--spacing-lg);
    }

    .modal-meta {
        display: flex;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-md);
        font-size: 0.9rem;
        color: var(--text-muted);
        flex-wrap: wrap; /* Allow wrapping on small screens */
    }

    .modal-category {
        background: var(--accent-primary);
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: var(--radius-sm);
        font-size: 0.8rem;
        font-weight: 500;
        text-transform: uppercase;
    }

    .modal-title {
        font-size: 2rem;
        margin-bottom: var(--spacing-md);
        line-height: 1.3;
        color: var(--text-primary);
    }

    .modal-author {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
        margin-bottom: var(--spacing-lg);
        padding: var(--spacing-md);
        background: var(--bg-tertiary);
        border-radius: var(--radius-md);
    }

    .modal-author-avatar {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        object-fit: cover;
    }

    .modal-author-name {
        font-weight: 600;
        color: var(--text-primary);
    }

    .modal-author-title {
        font-size: 0.9rem;
        color: var(--text-muted);
    }

    .modal-content-text {
        line-height: 1.8;
        margin-bottom: var(--spacing-lg);
        color: var(--text-secondary);
    }

    .modal-content-text h2 {
        margin: var(--spacing-lg) 0 var(--spacing-md);
        color: var(--accent-primary);
        font-size: 1.5rem;
    }

    .modal-content-text ul {
        margin: var(--spacing-md) 0;
        padding-left: var(--spacing-lg);
    }

    .modal-content-text li {
        margin-bottom: var(--spacing-xs);
    }

    .modal-actions {
        display: flex;
        gap: var(--spacing-sm);
        flex-wrap: wrap;
        justify-content: center; /* Center buttons */
    }
    
    /* Search Overlay Specifics */
    .search-overlay.active .search-content {
        transform: translateY(0);
        opacity: 1;
    }
    .search-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--bg-overlay);
        backdrop-filter: blur(10px);
        z-index: 2000;
        display: flex;
        align-items: flex-start; /* Align content to the top */
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
    }

    .search-overlay.active {
        opacity: 1;
        visibility: visible;
    }

    .search-content {
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        padding: var(--spacing-lg);
        width: 90%;
        max-width: 700px;
        margin-top: 10vh; /* Position slightly down from top */
        box-shadow: var(--shadow-xl);
        transform: translateY(-50px); /* Start slightly above */
        opacity: 0;
        transition: transform 0.3s ease-out, opacity 0.3s ease-out;
        display: flex;
        flex-direction: column;
        max-height: 80vh; /* Limit height of search content */
    }

    .search-header {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-md);
    }

    .search-input-wrapper {
        flex-grow: 1;
        position: relative;
    }

    .search-input-wrapper input {
        width: 100%;
        padding: var(--spacing-sm) var(--spacing-md);
        padding-left: 40px; /* Space for icon */
        border: 1px solid var(--border-color);
        border-radius: var(--radius-md);
        background: var(--bg-tertiary);
        color: var(--text-primary);
        font-size: 1.1rem;
        outline: none;
    }

    .search-input-wrapper input:focus {
        border-color: var(--accent-primary);
    }

    .search-input-wrapper .fa-search {
        position: absolute;
        left: 15px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--text-muted);
    }

    .close-search {
        background: none;
        border: none;
        color: var(--text-muted);
        font-size: 1.5rem;
        cursor: pointer;
        padding: var(--spacing-xs);
        border-radius: 50%;
        transition: color var(--transition-normal), background var(--transition-normal);
    }

    .close-search:hover {
        color: var(--text-primary);
        background: var(--bg-tertiary);
    }

    .search-results {
        max-height: 60vh; /* Adjust as needed */
        overflow-y: auto;
        margin-top: var(--spacing-sm);
        flex-grow: 1; /* Allow results to take available height */
        /* Custom Scrollbar for Webkit browsers */
        scrollbar-width: thin; /* Firefox */
        scrollbar-color: var(--accent-primary) var(--bg-tertiary); /* Firefox */
    }

    .search-results::-webkit-scrollbar {
        width: 8px;
    }
    .search-results::-webkit-scrollbar-track {
        background: var(--bg-tertiary);
        border-radius: var(--radius-sm);
    }
    .search-results::-webkit-scrollbar-thumb {
        background: var(--accent-primary);
        border-radius: var(--radius-sm);
    }
    .search-results::-webkit-scrollbar-thumb:hover {
        background: var(--accent-secondary);
    }

    .search-result-item {
        display: flex;
        gap: var(--spacing-md);
        padding: var(--spacing-md);
        border-radius: var(--radius-md);
        cursor: pointer;
        transition: all var(--transition-normal);
        border-bottom: 1px solid var(--border-color); /* Keeps items separated */
        position: relative;
        z-index: 0;
    }

    .search-result-item:last-child {
        border-bottom: none; /* No border for the last item */
    }

    .search-result-item:hover {
        background: var(--bg-tertiary);
    }

    .result-image {
        width: 60px;
        height: 60px;
        object-fit: cover;
        border-radius: var(--radius-sm);
        flex-shrink: 0; /* Prevent image from shrinking */
    }

    .result-content {
        flex-grow: 1;
    }

    .result-content h4 {
        font-size: 1rem;
        margin-bottom: var(--spacing-xs);
        color: var(--text-primary);
        line-height: 1.3;
    }

    .result-content p {
        font-size: 0.9rem;
        color: var(--text-secondary);
        margin-bottom: var(--spacing-xs);
        display: -webkit-box;
        -webkit-line-clamp: 2; /* Limit to 2 lines */
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    .result-meta {
        font-size: 0.8rem;
        color: var(--text-muted);
        text-transform: uppercase;
        font-weight: 500;
    }

    .no-results {
        text-align: center;
        color: var(--text-muted);
        padding: var(--spacing-md);
        font-size: 1.1rem;
    }

    /* Notifications */
    .notification {
        position: fixed;
        bottom: var(--spacing-lg);
        left: 50%;
        transform: translateX(-50%) translateY(100px); /* Start off-screen */
        background: var(--bg-card);
        color: var(--text-primary);
        padding: var(--spacing-md) var(--spacing-lg);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-md);
        opacity: 0;
        visibility: hidden;
        transition: transform 0.3s ease-out, opacity 0.3s ease-out, visibility 0.3s ease-out;
        z-index: 4000; /* Higher than other overlays */
        min-width: 250px;
        text-align: center;
    }

    .notification.show {
        opacity: 1;
        visibility: visible;
        transform: translateX(-50%) translateY(0); /* Slide in */
    }

    .notification-info {
        background: var(--accent-primary);
        color: white;
    }

    .notification-success {
        background: var(--accent-success);
        color: white;
    }

    .notification-error {
        background: var(--accent-secondary);
        color: white;
    }

    /* Responsive Adjustments */
    @media (max-width: 768px) {
        .modal-content {
            max-width: 95%;
            margin: var(--spacing-md);
        }
        .modal-image {
            height: 200px;
        }
        .modal-title {
            font-size: 1.5rem;
        }
        .modal-body {
            padding: var(--spacing-md);
        }
        .modal-actions {
            flex-direction: column;
        }
        .modal-actions .btn {
            width: 100%;
            justify-content: center;
        }
        .search-content {
            width: 95%;
            margin-top: 5vh;
        }
    }

    @media (max-width: 480px) {
        .modal-title {
            font-size: 1.3rem;
        }
        .modal-meta {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--spacing-xs);
        }
        .modal-close {
            width: 35px;
            height: 35px;
            font-size: 1rem;
        }
        .notification {
            width: 90%;
            left: 5%;
            transform: translateX(0) translateY(100px); /* Adjust for width */
        }
        .notification.show {
            transform: translateX(0) translateY(0);
        }
    }
`;

// Inject additional styles into the document head
document.addEventListener('DOMContentLoaded', () => {
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerText = additionalStyles;
    document.head.appendChild(styleSheet);
});


// New added JS below 
// ...existing code...

function displaySearchResults(results) {
    searchResults.innerHTML = '';

    if (results.length === 0) {
        searchResults.innerHTML = '<p class="no-results">No articles found</p>';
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
            // First close the search overlay
            closeSearchOverlay();
            
            // Then show the modal with a slight delay
            setTimeout(() => {
                const modal = createArticleModal(article);
                document.body.appendChild(modal);
                // Use requestAnimationFrame for smooth animation
                requestAnimationFrame(() => {
                    modal.classList.add('active');
                });
            }, 300);
        });

        searchResults.appendChild(resultItem);
    });
}

function createArticleModal(article) {
    const modal = document.createElement('div');
    modal.className = 'article-modal';
    modal.style.zIndex = '9999'; // Ensure modal is on top

    const date = new Date(article.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">
                    <i class="fas fa-times"></i>
                </button>
                <img src="${article.image}" alt="${article.title}" class="modal-image">
                <div class="modal-body">
                    <div class="modal-meta">
                        <span class="modal-category">${article.category}</span>
                        <span class="modal-date">${date}</span>
                        <span class="modal-read-time">${article.readTime} min read</span>
                    </div>
                    <h1 class="modal-title">${article.title}</h1>
                    <div class="modal-content-text">
                        <p>${article.excerpt}</p>
                        <p>This is a detailed article about ${article.title.toLowerCase()}.</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Add event listeners for closing
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');

    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    };

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    return modal;
}

// Update active nav link on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (!link) return;

        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);


document.querySelectorAll('a.nav-link[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    });
});
// Replace the existing click handler in createArticleCard function
card.addEventListener('click', (event) => {
    // Don't navigate if clicking on interactive elements
    if (event.target.tagName === 'BUTTON' || event.target.tagName === 'A') {
        return;
    }
    
    // Store the article data and additional context
    const articleContext = {
        article,
        currentCategory,
        currentPage,
        scrollPosition: window.scrollY
    };
    
    sessionStorage.setItem('articleContext', JSON.stringify(articleContext));
    window.location.href = `article.html?id=${article.id}`;
});