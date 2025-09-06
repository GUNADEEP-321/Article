// Article Page Script
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const articleDetails = document.getElementById('articleDetails');
    const loadingState = document.getElementById('loadingState');
    const errorState = document.getElementById('errorState');
    const backToHome = document.getElementById('backToHome');
    const backToHomeError = document.getElementById('backToHomeError');
    const likeBtn = document.getElementById('likeBtn');
    const shareBtn = document.getElementById('shareBtn');
    const shareOptions = document.querySelector('.share-options');
    const prevArticleBtn = document.getElementById('prevArticleBtn');
    const nextArticleBtn = document.getElementById('nextArticleBtn');
    const relatedArticlesGrid = document.getElementById('relatedArticlesGrid');
    const articleContent = document.getElementById('articleContent');
    const articleTags = document.getElementById('articleTags');
    const themeToggle = document.getElementById('themeToggle');
    const menuToggle = document.getElementById('menuToggle');
    const searchBtn = document.getElementById('searchBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const backToTopBtn = document.getElementById('backToTop');

    // Current article and related data
    let currentArticle = null;
    let relatedArticles = [];
    let allArticles = [];
    let likedArticles = JSON.parse(localStorage.getItem('likedArticles') || [];

    // Initialize the page
    function init() {
        loadThemePreference();
        loadArticle();
        setupEventListeners();
    }

    // Load article data
    function loadArticle() {
        // Get article ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const articleId = parseInt(urlParams.get('id'));

        // Try to get article from session storage first
        const articleContext = JSON.parse(sessionStorage.getItem('articleContext'));
        
        if (articleContext && articleContext.article && articleContext.article.id === articleId) {
            currentArticle = articleContext.article;
            displayArticle(currentArticle);
            loadRelatedArticles(currentArticle);
            restoreScrollPosition(articleContext);
        } else {
            // Fallback: Load from all articles
            generateArticlesData();
            const article = allArticles.find(a => a.id === articleId);
            
            if (article) {
                currentArticle = article;
                displayArticle(article);
                loadRelatedArticles(article);
            } else {
                showErrorState();
            }
        }
    }

    // Generate articles data (similar to main page)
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
            'Explore the latest developments in AI technology and how they\'re reshaping industries across the globe in 2025.',
            'Learn how to build robust, scalable web applications using modern frameworks and best practices.',
            'Dive deep into machine learning algorithms and understand their practical applications.',
            'Compare React and Vue frameworks to make an informed decision for your next project.',
            'Discover how edge computing is revolutionizing IoT applications and improving performance.',
            'Understand blockchain technology beyond cryptocurrency and its potential applications.',
            'Implement essential cybersecurity practices to protect your applications and users.',
            'Master cloud-native architecture principles for building resilient applications.',
            'Stay ahead with the latest mobile app development trends and technologies for 2025.',
            'Get started with data science fundamentals and practical applications.',
            'Compare REST and GraphQL APIs to choose the right approach for your project.',
            'Embrace DevOps culture to build better, faster, and more reliable software.',
            'See how 5G is impacting mobile development in 2025 and beyond.',
            'Apply natural language processing in your modern applications.',
            'Explore the benefits and challenges of microservices architecture.',
            'Optimize frontend performance with proven techniques.',
            'Develop robust backends with Node.js and Express.',
            'Understand the differences between SQL and NoSQL databases.',
            'Leverage Docker and Kubernetes for containerization.',
            'Build the next generation of web apps with PWA technology.'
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
    }

    // Display article
    function displayArticle(article) {
        // Format date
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

        // Update like button state
        updateLikeButton(article.id);

        // Generate article content
        generateArticleContent(article);

        // Generate tags
        generateTags(article);

        // Update document title
        document.title = `${article.title} - TechBlog`;

        // Hide loading, show content
        loadingState.style.display = 'none';
        articleDetails.style.display = 'block';
    }

    // Generate article content
    function generateArticleContent(article) {
        const content = articleContent;
        content.innerHTML = '';

        // Add introduction paragraph
        const intro = document.createElement('p');
        intro.textContent = article.excerpt;
        content.appendChild(intro);

        // Add sections based on article category
        const sections = getArticleSections(article.category);
        sections.forEach(section => {
            const sectionEl = document.createElement('div');
            sectionEl.className = 'article-section';

            const heading = document.createElement('h2');
            heading.textContent = section.title;
            sectionEl.appendChild(heading);

            section.paragraphs.forEach(para => {
                const p = document.createElement('p');
                p.textContent = para;
                sectionEl.appendChild(p);
            });

            if (section.code) {
                const codeBlock = document.createElement('div');
                codeBlock.className = 'code-block';
                const pre = document.createElement('pre');
                const code = document.createElement('code');
                code.textContent = section.code;
                pre.appendChild(code);
                codeBlock.appendChild(pre);
                sectionEl.appendChild(codeBlock);
            }

            if (section.list) {
                const list = document.createElement('ul');
                list.className = 'feature-list';
                section.list.forEach(item => {
                    const li = document.createElement('li');
                    li.textContent = item;
                    list.appendChild(li);
                });
                sectionEl.appendChild(list);
            }

            content.appendChild(sectionEl);
        });

        // Add conclusion
        const conclusion = document.createElement('div');
        conclusion.className = 'article-section';
        const conclusionHeading = document.createElement('h2');
        conclusionHeading.textContent = 'Conclusion';
        conclusion.appendChild(conclusionHeading);

        const conclusionPara = document.createElement('p');
        conclusionPara.textContent = `In conclusion, ${article.title.toLowerCase()} represents an important development in ${article.category}. The insights and techniques discussed in this article provide a solid foundation for further exploration and implementation in your own projects.`;
        conclusion.appendChild(conclusionPara);

        content.appendChild(conclusion);
    }

    // Get article sections based on category
    function getArticleSections(category) {
        const sections = {
            technology: [
                {
                    title: 'Current Technological Landscape',
                    paragraphs: [
                        `The field of ${category} is evolving at an unprecedented pace, with new innovations emerging daily.`,
                        'Companies across all industries are leveraging these advancements to gain competitive advantages and improve operational efficiency.'
                    ],
                    list: [
                        'Emerging technologies to watch',
                        'Industry adoption rates',
                        'Potential societal impacts'
                    ]
                },
                {
                    title: 'Key Innovations',
                    paragraphs: [
                        'Several groundbreaking innovations have recently entered the market, each with unique capabilities and applications.',
                        'These technologies are not just theoretical concepts but practical solutions to real-world problems.'
                    ]
                }
            ],
            programming: [
                {
                    title: 'Core Concepts',
                    paragraphs: [
                        'Understanding the fundamental principles is crucial for mastering any programming paradigm.',
                        'These concepts form the building blocks for more advanced topics and techniques.'
                    ],
                    code: 'function greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet("World"));'
                },
                {
                    title: 'Best Practices',
                    paragraphs: [
                        'Following established best practices leads to more maintainable and efficient code.',
                        'These guidelines have been developed through years of collective experience in the industry.'
                    ],
                    list: [
                        'Code organization',
                        'Naming conventions',
                        'Error handling',
                        'Performance considerations'
                    ]
                }
            ],
            ai: [
                {
                    title: 'Fundamentals of AI',
                    paragraphs: [
                        'Artificial Intelligence encompasses a wide range of techniques and approaches to simulate human intelligence.',
                        'The field has grown exponentially in recent years, with applications in nearly every industry.'
                    ]
                },
                {
                    title: 'Practical Applications',
                    paragraphs: [
                        'From healthcare to finance, AI is transforming how we approach complex problems.',
                        'These real-world implementations demonstrate the tangible benefits of AI technologies.'
                    ],
                    list: [
                        'Predictive analytics',
                        'Natural language processing',
                        'Computer vision',
                        'Autonomous systems'
                    ]
                }
            ],
            webdev: [
                {
                    title: 'Modern Web Development',
                    paragraphs: [
                        'The web development landscape has changed dramatically in recent years with new frameworks and tools.',
                        'Developers now have more options than ever for building robust web applications.'
                    ],
                    code: 'const express = require("express");\nconst app = express();\n\napp.get("/", (req, res) => {\n  res.send("Hello World!");\n});\n\napp.listen(3000);'
                },
                {
                    title: 'Performance Optimization',
                    paragraphs: [
                        'Web performance is crucial for user experience and search engine rankings.',
                        'These techniques can significantly improve your website\'s speed and responsiveness.'
                    ]
                }
            ],
            mobile: [
                {
                    title: 'Mobile Development Trends',
                    paragraphs: [
                        'The mobile app market continues to grow, with new technologies shaping development approaches.',
                        'Staying current with these trends is essential for building successful mobile applications.'
                    ]
                },
                {
                    title: 'Cross-Platform Solutions',
                    paragraphs: [
                        'Frameworks that allow code sharing across platforms are becoming increasingly sophisticated.',
                        'These tools can dramatically reduce development time and maintenance costs.'
                    ],
                    list: [
                        'React Native',
                        'Flutter',
                        'Xamarin',
                        'NativeScript'
                    ]
                }
            ]
        };

        return sections[category] || sections.technology;
    }

    // Generate tags for article
    function generateTags(article) {
        articleTags.innerHTML = '';
        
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
            articleTags.appendChild(tagElement);
        });
    }

    // Get random tag
    function getRandomTag() {
        const tags = ['innovation', 'trends', 'guide', 'tutorial', 'how-to', 'deep-dive', 'analysis'];
        return tags[Math.floor(Math.random() * tags.length)];
    }

    // Load related articles
    function loadRelatedArticles(article) {
        relatedArticlesGrid.innerHTML = '';
        
        // Get articles from same category
        relatedArticles = allArticles
            .filter(a => a.category === article.category && a.id !== article.id)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);
        
        if (relatedArticles.length === 0) {
            // Fallback: get random articles if no same-category articles
            relatedArticles = allArticles
                .filter(a => a.id !== article.id)
                .sort(() => 0.5 - Math.random())
                .slice(0, 3);
        }
        
        // Display related articles
        relatedArticles.forEach(article => {
            const articleCard = createArticleCard(article);
            relatedArticlesGrid.appendChild(articleCard);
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
                relatedArticles,
                scrollPosition: window.scrollY
            }));
            window.location.href = `article.html?id=${article.id}`;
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

    // Update like button state
    function updateLikeButton(articleId) {
        if (likedArticles.includes(articleId)) {
            likeBtn.classList.add('active');
            likeBtn.querySelector('i').style.color = '#ff6b6b';
        } else {
            likeBtn.classList.remove('active');
            likeBtn.querySelector('i').style.color = '';
        }
    }

    // Show error state
    function showErrorState() {
        loadingState.style.display = 'none';
        articleDetails.style.display = 'none';
        errorState.style.display = 'block';
    }

    // Restore scroll position
    function restoreScrollPosition(context) {
        if (context && context.scrollPosition) {
            window.scrollTo(0, context.scrollPosition);
        }
    }

    // Setup event listeners
    function setupEventListeners() {
        // Back to home buttons
        backToHome.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
        
        backToHomeError.addEventListener('click', () => {
            window.location.href = 'index.html';
        });

        // Like button
        likeBtn.addEventListener('click', () => {
            if (!currentArticle) return;
            
            const articleId = currentArticle.id;
            const index = likedArticles.indexOf(articleId);
            
            if (index === -1) {
                // Like article
                likedArticles.push(articleId);
                currentArticle.likes += 1;
                document.getElementById('articleLikes').textContent = formatNumber(currentArticle.likes);
            } else {
                // Unlike article
                likedArticles.splice(index, 1);
                currentArticle.likes -= 1;
                document.getElementById('articleLikes').textContent = formatNumber(currentArticle.likes);
            }
            
            // Update button and save to localStorage
            updateLikeButton(articleId);
            localStorage.setItem('likedArticles', JSON.stringify(likedArticles));
        });

        // Share button
        shareBtn.addEventListener('click', () => {
            shareOptions.classList.toggle('active');
        });

        // Close share options when clicking outside
        document.addEventListener('click', (e) => {
            if (!shareBtn.contains(e.target) && !shareOptions.contains(e.target)) {
                shareOptions.classList.remove('active');
            }
        });

        // Setup share options
        document.querySelectorAll('.share-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                shareOptions.classList.remove('active');
                
                if (option.classList.contains('copy-link')) {
                    // Copy link to clipboard
                    navigator.clipboard.writeText(window.location.href)
                        .then(() => {
                            showNotification('Link copied to clipboard!', 'success');
                        })
                        .catch(() => {
                            showNotification('Failed to copy link', 'error');
                        });
                } else {
                    // Social sharing
                    let url = '';
                    const shareUrl = encodeURIComponent(window.location.href);
                    const shareText = encodeURIComponent(`Check out this article: ${currentArticle.title}`);
                    
                    if (option.classList.contains('twitter')) {
                        url = `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`;
                    } else if (option.classList.contains('facebook')) {
                        url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
                    } else if (option.classList.contains('linkedin')) {
                        url = `https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareText}`;
                    }
                    
                    if (url) {
                        window.open(url, '_blank', 'width=600,height=400');
                    }
                }
            });
        });

        // Previous/next article buttons
        prevArticleBtn.addEventListener('click', () => {
            if (!currentArticle || relatedArticles.length === 0) return;
            
            const currentIndex = allArticles.findIndex(a => a.id === currentArticle.id);
            const prevArticle = allArticles[currentIndex - 1] || allArticles[allArticles.length - 1];
            
            sessionStorage.setItem('articleContext', JSON.stringify({
                article: prevArticle,
                scrollPosition: 0
            }));
            window.location.href = `article.html?id=${prevArticle.id}`;
        });

        nextArticleBtn.addEventListener('click', () => {
            if (!currentArticle || relatedArticles.length === 0) return;
            
            const currentIndex = allArticles.findIndex(a => a.id === currentArticle.id);
            const nextArticle = allArticles[currentIndex + 1] || allArticles[0];
            
            sessionStorage.setItem('articleContext', JSON.stringify({
                article: nextArticle,
                scrollPosition: 0
            }));
            window.location.href = `article.html?id=${nextArticle.id}`;
        });

        // Theme toggle
        themeToggle.addEventListener('click', toggleTheme);

        // Mobile menu toggle
        menuToggle.addEventListener('click', toggleMobileMenu);

        // Search functionality
        searchBtn.addEventListener('click', openSearch);
        closeSearch.addEventListener('click', closeSearchOverlay);
        searchInput.addEventListener('input', debounce(handleSearch, 300));
        searchInput.addEventListener('keydown', handleSearchKeydown);

        // Back to top button
        backToTopBtn.addEventListener('click', scrollToTop);

        // Scroll events
        window.addEventListener('scroll', handleScroll);
    }

    // Theme functions
    function loadThemePreference() {
        const theme = localStorage.getItem('theme');
        if (theme === 'light') {
            document.body.classList.add('light-theme');
            document.body.classList.remove('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }

    function toggleTheme() {
        if (document.body.classList.contains('light-theme')) {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.body.classList.add('light-theme');
            document.body.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }

    // Mobile menu toggle
    function toggleMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');

        // Close mobile menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // Search functions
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
                closeSearchOverlay();
                sessionStorage.setItem('articleContext', JSON.stringify({
                    article,
                    scrollPosition: 0
                }));
                window.location.href = `article.html?id=${article.id}`;
            });

            searchResults.appendChild(resultItem);
        });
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

    // Debounce function
    function debounce(func, delay) {
        let timeout;
        return function(...args) {
            const context = this;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), delay);
        };
    }

    // Initialize the page
    init();
});