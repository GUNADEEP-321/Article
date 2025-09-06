// Enhanced Article Page Script with Monetization Features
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
    
    // Monetization Elements
    const premiumNotice = document.getElementById('premiumNotice');
    const upgradeToPremium = document.getElementById('upgradeToPremium');
    const affiliateGrid = document.getElementById('affiliateGrid');
    const leadMagnetEmail = document.getElementById('leadMagnetEmail');
    const downloadToolkit = document.getElementById('downloadToolkit');
    const supportBtns = document.querySelectorAll('.support-btn');
    const adContainers = document.querySelectorAll('.ad-container');

    // Current article and related data
    let currentArticle = null;
    let relatedArticles = [];
    let allArticles = [];
    let likedArticles = JSON.parse(localStorage.getItem('likedArticles') || '[]');
    
    // User data for monetization (without daily limits)
    let userProfile = {
        isPremium: JSON.parse(localStorage.getItem('isPremium') || 'false'),
        subscriptionDate: localStorage.getItem('subscriptionDate'),
        readingTime: 0,
        articlesRead: JSON.parse(localStorage.getItem('articlesRead') || '0'),
        emailSubscribed: JSON.parse(localStorage.getItem('emailSubscribed') || 'false'),
        totalDonations: JSON.parse(localStorage.getItem('totalDonations') || '0'),
        lastVisitDate: localStorage.getItem('lastVisitDate')
    };
    
    // Monetization configuration (without daily limits)
    const monetizationConfig = {
        showAdsAfterTime: 10000, // Show ads after 10 seconds
        premiumPromptAfter: 5, // Show premium prompt after 5 articles
        affiliateCommission: 0.05, // 5% commission
        adsEnabled: !userProfile.isPremium,
        readingTimeThreshold: 30000 // 30 seconds
    };

    // Affiliate products database
    const affiliateProducts = [
        {
            id: 1,
            name: "Complete JavaScript Course",
            price: "$89.99",
            originalPrice: "$199.99",
            image: "https://picsum.photos/200/150?random=course1",
            rating: 4.8,
            reviews: 12453,
            category: "programming",
            affiliate: true,
            commission: 8.99,
            link: "https://example.com/js-course"
        },
        {
            id: 2,
            name: "React Developer Bundle",
            price: "$149.99",
            originalPrice: "$299.99",
            image: "https://picsum.photos/200/150?random=course2",
            rating: 4.9,
            reviews: 8967,
            category: "webdev",
            affiliate: true,
            commission: 14.99,
            link: "https://example.com/react-bundle"
        },
        {
            id: 3,
            name: "AI & Machine Learning Masterclass",
            price: "$199.99",
            originalPrice: "$399.99",
            image: "https://picsum.photos/200/150?random=course3",
            rating: 4.7,
            reviews: 6789,
            category: "ai",
            affiliate: true,
            commission: 19.99,
            link: "https://example.com/ai-course"
        },
        {
            id: 4,
            name: "Mobile App Development Kit",
            price: "$119.99",
            originalPrice: "$249.99",
            image: "https://picsum.photos/200/150?random=course4",
            rating: 4.6,
            reviews: 4532,
            category: "mobile",
            affiliate: true,
            commission: 11.99,
            link: "https://example.com/mobile-kit"
        }
    ];

    // Initialize the page
    function init() {
        loadThemePreference();
        checkUserStatus();
        loadArticle();
        setupEventListeners();
        initializeMonetization();
        startReadingTimeTracker();
    }

    // Check user status (daily limits disabled)
    function checkUserStatus() {
        const today = new Date().toDateString();
        
        if (userProfile.lastVisitDate !== today) {
            // Reset daily counters
            userProfile.freeArticlesToday = 0;
            userProfile.lastVisitDate = today;
            localStorage.setItem('freeArticlesToday', '0');
            localStorage.setItem('lastVisitDate', today);
        }
        
        // Always allow access - no daily limits
        return true;
    }

    // Initialize monetization features (without daily limits)
    function initializeMonetization() {
        // Always allow access - no paywall check needed
        
        // Load affiliate products
        loadAffiliateProducts();
        
        // Show ads if not premium
        if (monetizationConfig.adsEnabled) {
            setTimeout(showAds, monetizationConfig.showAdsAfterTime);
        }
        
        // Track article read (without daily limits)
        userProfile.articlesRead++;
        localStorage.setItem('articlesRead', userProfile.articlesRead.toString());
        
        // Show premium prompt occasionally (not based on daily limits)
        if (userProfile.articlesRead % monetizationConfig.premiumPromptAfter === 0 && !userProfile.isPremium) {
            setTimeout(showPremiumPrompt, 20000); // After 20 seconds
        }
    }

    // Load affiliate products based on article category
    function loadAffiliateProducts() {
        if (!affiliateGrid) return;
        
        const relevantProducts = affiliateProducts.filter(product => 
            !currentArticle || product.category === currentArticle.category
        ).slice(0, 2);
        
        affiliateGrid.innerHTML = relevantProducts.map(product => `
            <div class="affiliate-product" data-product-id="${product.id}">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h4 class="product-name">${product.name}</h4>
                    <div class="product-rating">
                        ${generateStars(product.rating)}
                        <span class="rating-text">${product.rating} (${product.reviews.toLocaleString()} reviews)</span>
                    </div>
                    <div class="product-pricing">
                        <span class="current-price">${product.price}</span>
                        <span class="original-price">${product.originalPrice}</span>
                        <span class="discount">Save ${Math.round(((parseFloat(product.originalPrice.slice(1)) - parseFloat(product.price.slice(1))) / parseFloat(product.originalPrice.slice(1))) * 100)}%</span>
                    </div>
                    <button class="btn btn-affiliate" onclick="trackAffiliateClick(${product.id}, '${product.link}')">
                        <i class="fas fa-external-link-alt"></i>
                        <span>Learn More</span>
                    </button>
                </div>
            </div>
        `).join('');
    }

    // Generate star rating
    function generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        let stars = '';
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        return stars;
    }

    // Track affiliate clicks
    function trackAffiliateClick(productId, link) {
        const product = affiliateProducts.find(p => p.id === productId);
        if (product) {
            // Track analytics
            console.log(`Affiliate click: ${product.name} - Commission: $${product.commission}`);
            
            // Store in analytics
            const affiliateClicks = JSON.parse(localStorage.getItem('affiliateClicks') || '[]');
            affiliateClicks.push({
                productId,
                productName: product.name,
                commission: product.commission,
                timestamp: new Date().toISOString(),
                articleId: currentArticle?.id
            });
            localStorage.setItem('affiliateClicks', JSON.stringify(affiliateClicks));
            
            // Open affiliate link
            window.open(link, '_blank');
        }
    }

    // Show premium prompt
    function showPremiumPrompt() {
        if (premiumNotice) {
            premiumNotice.style.display = 'block';
            premiumNotice.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    // Show ads
    function showAds() {
        adContainers.forEach(ad => {
            ad.style.display = 'block';
            animateElementIn(ad);
        });
    }

    // Animate element in
    function animateElementIn(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100);
    }

    // Start reading time tracker
    function startReadingTimeTracker() {
        let startTime = Date.now();
        let isActive = true;
        
        // Track when user leaves/returns to tab
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                isActive = false;
                userProfile.readingTime += Date.now() - startTime;
            } else {
                isActive = true;
                startTime = Date.now();
            }
        });
        
        // Track before page unload
        window.addEventListener('beforeunload', () => {
            if (isActive) {
                userProfile.readingTime += Date.now() - startTime;
                localStorage.setItem('totalReadingTime', userProfile.readingTime.toString());
            }
        });
        
        // Check reading engagement
        setTimeout(() => {
            if (userProfile.readingTime >= monetizationConfig.readingTimeThreshold) {
                showEngagementReward();
            }
        }, monetizationConfig.readingTimeThreshold);
    }

    // Show engagement reward
    function showEngagementReward() {
        if (!userProfile.emailSubscribed) {
            showNotification('🎉 You\'re an engaged reader! Get our free developer toolkit by subscribing below.', 'success', 8000);
        }
    }

    // Enhanced notification system
    function showNotification(message, type = 'info', duration = 5000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        document.body.appendChild(notification);

        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });

        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);

        // Auto remove
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }

    // Setup enhanced event listeners
    function setupEnhancedEventListeners() {
        // Premium upgrade button
        if (upgradeToPremium) {
            upgradeToPremium.addEventListener('click', () => {
                showPremiumSubscriptionModal();
            });
        }

        // Lead magnet download
        if (downloadToolkit) {
            downloadToolkit.addEventListener('click', () => {
                handleLeadMagnetDownload();
            });
        }

        // Support/donation buttons
        supportBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const amount = btn.dataset.amount;
                handleDonation(amount);
            });
        });

        // Ad click tracking
        adContainers.forEach(ad => {
            ad.addEventListener('click', () => {
                trackAdClick(ad.id);
            });
        });
    }

    // Show premium subscription modal
    function showPremiumSubscriptionModal() {
        const modal = document.createElement('div');
        modal.className = 'subscription-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <button class="modal-close">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="subscription-header">
                        <i class="fas fa-crown"></i>
                        <h2>Upgrade to Premium</h2>
                        <p>Join thousands of developers who love our premium experience</p>
                    </div>
                    <div class="subscription-plans">
                        <div class="plan">
                            <h3>Monthly</h3>
                            <div class="price">$9.99<span>/month</span></div>
                            <button class="btn btn-primary" onclick="subscribeToPlan('monthly')">
                                Choose Monthly
                            </button>
                        </div>
                        <div class="plan featured">
                            <div class="popular-badge">Most Popular</div>
                            <h3>Yearly</h3>
                            <div class="price">$99.99<span>/year</span></div>
                            <div class="savings">Save $19.89</div>
                            <button class="btn btn-premium" onclick="subscribeToPlan('yearly')">
                                Choose Yearly
                            </button>
                        </div>
                    </div>
                    <div class="premium-features">
                        <div class="feature">
                            <i class="fas fa-infinity"></i>
                            <span>Unlimited article access</span>
                        </div>
                        <div class="feature">
                            <i class="fas fa-ad"></i>
                            <span>Ad-free reading experience</span>
                        </div>
                        <div class="feature">
                            <i class="fas fa-download"></i>
                            <span>Download articles for offline reading</span>
                        </div>
                        <div class="feature">
                            <i class="fas fa-video"></i>
                            <span>Exclusive video tutorials</span>
                        </div>
                        <div class="feature">
                            <i class="fas fa-users"></i>
                            <span>Access to premium community</span>
                        </div>
                        <div class="feature">
                            <i class="fas fa-headset"></i>
                            <span>Priority customer support</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Close modal functionality
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');

        closeBtn.addEventListener('click', () => {
            modal.remove();
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                modal.remove();
            }
        });

        // Show modal
        setTimeout(() => modal.classList.add('active'), 100);
    }

    // Handle lead magnet download
    function handleLeadMagnetDownload() {
        const email = leadMagnetEmail.value.trim();
        
        if (!email || !isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate download
        userProfile.emailSubscribed = true;
        localStorage.setItem('emailSubscribed', 'true');
        localStorage.setItem('userEmail', email);

        showNotification('🎉 Thank you! Your free toolkit is downloading...', 'success');
        
        // Simulate file download
        setTimeout(() => {
            const link = document.createElement('a');
            link.href = 'data:text/plain;charset=utf-8,Thank you for downloading our Developer Toolkit!';
            link.download = 'developer-toolkit.txt';
            link.click();
        }, 1000);

        leadMagnetEmail.value = '';
    }

    // Handle donations
    function handleDonation(amount) {
        if (amount === 'custom') {
            const customAmount = prompt('Enter custom amount ($):');
            if (customAmount && !isNaN(customAmount) && parseFloat(customAmount) > 0) {
                amount = parseFloat(customAmount);
            } else {
                return;
            }
        } else {
            amount = parseFloat(amount);
        }

        // Simulate payment processing
        showNotification('Opening payment gateway...', 'info');
        
        setTimeout(() => {
            userProfile.totalDonations += amount;
            localStorage.setItem('totalDonations', userProfile.totalDonations.toString());
            
            // Track donation
            const donations = JSON.parse(localStorage.getItem('donations') || '[]');
            donations.push({
                amount,
                timestamp: new Date().toISOString(),
                articleId: currentArticle?.id
            });
            localStorage.setItem('donations', JSON.stringify(donations));
            
            showNotification(`Thank you for your ${amount === parseInt(amount) ? '$' + amount : '$' + amount.toFixed(2)} donation! 🙏`, 'success');
        }, 2000);
    }

    // Track ad clicks
    function trackAdClick(adId) {
        const adClicks = JSON.parse(localStorage.getItem('adClicks') || '[]');
        adClicks.push({
            adId,
            timestamp: new Date().toISOString(),
            articleId: currentArticle?.id
        });
        localStorage.setItem('adClicks', JSON.stringify(adClicks));
        
        console.log(`Ad clicked: ${adId}`);
    }

    // Subscribe to plan
    function subscribeToPlan(planType) {
        showNotification('Redirecting to payment processor...', 'info');
        
        setTimeout(() => {
            userProfile.isPremium = true;
            userProfile.subscriptionDate = new Date().toISOString();
            localStorage.setItem('isPremium', 'true');
            localStorage.setItem('subscriptionDate', userProfile.subscriptionDate);
            
            showNotification('🎉 Welcome to Premium! Enjoy your ad-free experience.', 'success');
            
            // Hide ads and premium prompts
            adContainers.forEach(ad => ad.style.display = 'none');
            if (premiumNotice) premiumNotice.style.display = 'none';
            
            // Close modal
            document.querySelector('.subscription-modal')?.remove();
        }, 2000);
    }

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Make functions globally available
    window.trackAffiliateClick = trackAffiliateClick;
    window.subscribeToPlan = subscribeToPlan;
    window.upgradeToPremiumPlan = () => showPremiumSubscriptionModal();

    // Load article data (keeping original functionality)
    function loadArticle() {
        const urlParams = new URLSearchParams(window.location.search);
        const articleId = parseInt(urlParams.get('id'));

        const articleContext = JSON.parse(sessionStorage.getItem('articleContext'));
        
        if (articleContext && articleContext.article && articleContext.article.id === articleId) {
            currentArticle = articleContext.article;
            displayArticle(currentArticle);
            loadRelatedArticles(currentArticle);
        } else {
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

    // Generate articles data (keeping original)
    function generateArticlesData() {
        const categories = ['technology', 'programming', 'ai', 'webdev', 'mobile'];
        const authors = ['Sarah Chen', 'Alex Rodriguez', 'Emma Thompson', 'Michael Kim', 'Lisa Wang'];
        const titles = [
            'The Future of Artificial Intelligence in 2025',
            'Building Scalable Web Applications',
            'Machine Learning Algorithms Guide',
            'React vs Vue Framework Comparison',
            'Edge Computing in IoT Applications'
        ];

        allArticles = [];
        for (let i = 0; i < 1000; i++) {
            allArticles.push({
                id: i + 1,
                title: titles[i % titles.length] + ' #' + (i + 1),
                excerpt: 'Comprehensive guide to modern technology trends and best practices.',
                category: categories[i % categories.length],
                date: new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
                readTime: Math.floor(Math.random() * 10) + 3,
                author: authors[i % authors.length],
                authorAvatar: `https://randomuser.me/api/portraits/med/${i % 2 === 0 ? 'men' : 'women'}/${i % 99}.jpg`,
                image: `https://picsum.photos/800/400?random=${i+1}`,
                views: Math.floor(Math.random() * 100000),
                likes: Math.floor(Math.random() * 10000),
                comments: Math.floor(Math.random() * 500)
            });
        }
    }

    // Display article (simplified version)
    function displayArticle(article) {
        if (!article) return;

        const date = new Date(article.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        document.getElementById('articleTitle').textContent = article.title;
        document.getElementById('articleCategory').textContent = article.category;
        document.getElementById('articleDate').textContent = date;
        document.getElementById('articleReadTime').textContent = `${article.readTime} min read`;
        document.getElementById('articleImage').src = article.image;
        document.getElementById('authorName').textContent = article.author;
        document.getElementById('articleViews').textContent = formatNumber(article.views);
        document.getElementById('articleLikes').textContent = formatNumber(article.likes);
        document.getElementById('articleComments').textContent = formatNumber(article.comments);

        // Generate content
        generateArticleContent(article);
        
        loadingState.style.display = 'none';
        articleDetails.style.display = 'block';
    }

    // Generate article content
    function generateArticleContent(article) {
        if (!articleContent) return;
        
        articleContent.innerHTML = `
            <p>This comprehensive guide explores ${article.title.toLowerCase()} and provides practical insights for developers.</p>
            <h2>Overview</h2>
            <p>Understanding the fundamentals and advanced concepts in ${article.category} development.</p>
            <h2>Key Features</h2>
            <ul>
                <li>Modern development practices</li>
                <li>Performance optimization techniques</li>
                <li>Best practices and patterns</li>
                <li>Real-world examples</li>
            </ul>
            <h2>Implementation</h2>
            <p>Here's how to implement these concepts in your projects:</p>
            <pre><code>// Example implementation
function ${article.category}Example() {
    return "Modern ${article.category} development";
}</code></pre>
            <h2>Conclusion</h2>
            <p>By following these principles, you'll be able to create better applications using ${article.category} technologies.</p>
        `;
    }

    // Load related articles
    function loadRelatedArticles(article) {
        if (!relatedArticlesGrid) return;
        
        relatedArticles = allArticles
            .filter(a => a.category === article.category && a.id !== article.id)
            .slice(0, 3);
        
        relatedArticlesGrid.innerHTML = relatedArticles.map(article => `
            <div class="article-card" onclick="location.href='article.html?id=${article.id}'">
                <img src="${article.image}" alt="${article.title}" class="article-image">
                <div class="article-content">
                    <h3 class="article-title">${article.title}</h3>
                    <p class="article-excerpt">${article.excerpt}</p>
                </div>
            </div>
        `).join('');
    }

    // Format numbers
    function formatNumber(num) {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    }

    // Load theme preference
    function loadThemePreference() {
        const theme = localStorage.getItem('theme') || 'dark';
        document.body.className = theme === 'light' ? 'light-theme' : 'dark-theme';
    }

    // Show error state
    function showErrorState() {
        loadingState.style.display = 'none';
        articleDetails.style.display = 'none';
        errorState.style.display = 'block';
    }

    // Setup basic event listeners
    function setupEventListeners() {
        // Basic navigation
        if (backToHome) backToHome.addEventListener('click', () => location.href = 'index.html');
        if (backToHomeError) backToHomeError.addEventListener('click', () => location.href = 'index.html');
        
        // Setup enhanced listeners
        setupEnhancedEventListeners();
    }

    // Initialize everything
    init();
});