// Article Navigation - Handle article clicks from home page
class ArticleNavigation {
    constructor() {
        this.init();
    }

    init() {
        console.log('🔗 Article Navigation initializing...');
        
        // Check if ArticleDatabase is available
        if (!window.ArticleDatabase) {
            console.error('❌ ArticleDatabase not found! Make sure article-database.js is loaded first.');
            return;
        }
        
        this.setupArticleCards();
        this.enhanceExistingCards();
        
        console.log('✅ Article Navigation ready');
    }

    setupArticleCards() {
        // Find all article containers and make them clickable
        const articleContainers = document.querySelectorAll('.blog-card, .article-card, .card');
        
        articleContainers.forEach((card, index) => {
            this.enhanceArticleCard(card, index);
        });
    }

    enhanceArticleCard(card, index) {
        // Get all articles from database
        const allArticles = window.ArticleDatabase.getAllArticles();
        
        // Map card to article (use index or data attribute)
        let articleId = card.dataset.articleId;
        
        if (!articleId && index < allArticles.length) {
            // If no explicit article ID, use index-based mapping
            articleId = allArticles[index].id;
            card.dataset.articleId = articleId;
        }
        
        if (!articleId) return;
        
        const article = window.ArticleDatabase.getArticle(articleId);
        if (!article) return;
        
        // Update card content with article data
        this.updateCardContent(card, article);
        
        // Make card clickable
        this.makeCardClickable(card, articleId);
        
        // Add enhanced hover effects
        this.addHoverEffects(card);
    }

    updateCardContent(card, article) {
        // Update card image
        const cardImage = card.querySelector('.card-image img, .blog-image img, img');
        if (cardImage) {
            cardImage.src = article.image;
            cardImage.alt = article.title;
        }
        
        // Update card category
        const cardCategory = card.querySelector('.card-category, .blog-category, .category');
        if (cardCategory) {
            cardCategory.textContent = article.category;
        }
        
        // Update card title
        const cardTitle = card.querySelector('.card-title, .blog-title, h3, h2');
        if (cardTitle) {
            cardTitle.textContent = article.title;
        }
        
        // Update card excerpt
        const cardExcerpt = card.querySelector('.card-excerpt, .blog-excerpt, .excerpt, p');
        if (cardExcerpt && !cardExcerpt.querySelector('img')) {
            cardExcerpt.textContent = article.excerpt;
        }
        
        // Update author info
        const authorName = card.querySelector('.author-name, .card-author');
        if (authorName) {
            authorName.textContent = article.author.name;
        }
        
        // Update read time
        const readTime = card.querySelector('.read-time, .card-time');
        if (readTime) {
            readTime.textContent = `${article.readTime} min read`;
        }
        
        // Update date
        const cardDate = card.querySelector('.card-date, .blog-date, .date');
        if (cardDate) {
            cardDate.textContent = this.formatDate(article.date);
        }
        
        // Add difficulty indicator
        this.addDifficultyIndicator(card, article.difficulty);
        
        // Add tags
        this.addTagsToCard(card, article.tags);
    }

    addDifficultyIndicator(card, difficulty) {
        // Check if difficulty indicator already exists
        let difficultyElement = card.querySelector('.difficulty-indicator');
        
        if (!difficultyElement) {
            difficultyElement = document.createElement('div');
            difficultyElement.className = 'difficulty-indicator';
            
            // Find a good place to insert it (near meta info)
            const metaSection = card.querySelector('.card-meta, .blog-meta, .card-footer');
            if (metaSection) {
                metaSection.appendChild(difficultyElement);
            } else {
                card.appendChild(difficultyElement);
            }
        }
        
        const difficultyColors = {
            'Beginner': '#22c55e',
            'Intermediate': '#f59e0b',
            'Advanced': '#ef4444'
        };
        
        difficultyElement.innerHTML = `
            <i class="fas fa-signal" style="color: ${difficultyColors[difficulty] || '#6b7280'}"></i>
            <span>${difficulty}</span>
        `;
        
        difficultyElement.style.cssText = `
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 0.8rem;
            color: ${difficultyColors[difficulty] || '#6b7280'};
            font-weight: 500;
        `;
    }

    addTagsToCard(card, tags) {
        // Check if tags already exist
        let tagsContainer = card.querySelector('.card-tags');
        
        if (!tagsContainer && tags && tags.length > 0) {
            tagsContainer = document.createElement('div');
            tagsContainer.className = 'card-tags';
            
            // Add to card footer or end of card
            const footer = card.querySelector('.card-footer, .card-meta');
            if (footer) {
                footer.appendChild(tagsContainer);
            } else {
                card.appendChild(tagsContainer);
            }
        }
        
        if (tagsContainer && tags) {
            // Show first 3 tags
            const displayTags = tags.slice(0, 3);
            tagsContainer.innerHTML = displayTags.map(tag => 
                `<span class="mini-tag">${tag}</span>`
            ).join('');
            
            tagsContainer.style.cssText = `
                display: flex;
                gap: 4px;
                flex-wrap: wrap;
                margin-top: 8px;
            `;
            
            // Add mini-tag styles
            const miniTags = tagsContainer.querySelectorAll('.mini-tag');
            miniTags.forEach(tag => {
                tag.style.cssText = `
                    background: var(--bg-tertiary, #f3f4f6);
                    color: var(--text-secondary, #6b7280);
                    padding: 2px 6px;
                    border-radius: 4px;
                    font-size: 0.7rem;
                    font-weight: 500;
                `;
            });
        }
    }

    makeCardClickable(card, articleId) {
        // Add click handler
        card.style.cursor = 'pointer';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `Read article: ${card.querySelector('.card-title, h3, h2')?.textContent || 'Article'}`);
        
        const clickHandler = (event) => {
            // Prevent default link behavior if card contains links
            event.preventDefault();
            
            // Navigate to article
            this.navigateToArticle(articleId);
        };
        
        const keyHandler = (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                this.navigateToArticle(articleId);
            }
        };
        
        // Remove existing listeners to prevent duplicates
        card.removeEventListener('click', clickHandler);
        card.removeEventListener('keydown', keyHandler);
        
        // Add new listeners
        card.addEventListener('click', clickHandler);
        card.addEventListener('keydown', keyHandler);
        
        // Add navigation indicator
        this.addNavigationIndicator(card);
    }

    addNavigationIndicator(card) {
        // Check if indicator already exists
        if (card.querySelector('.nav-indicator')) return;
        
        const indicator = document.createElement('div');
        indicator.className = 'nav-indicator';
        indicator.innerHTML = '<i class="fas fa-arrow-right"></i>';
        
        indicator.style.cssText = `
            position: absolute;
            top: 12px;
            right: 12px;
            width: 32px;
            height: 32px;
            background: rgba(0, 212, 255, 0.9);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.8rem;
            opacity: 0;
            transform: translateX(10px);
            transition: all 0.3s ease;
            box-shadow: 0 2px 8px rgba(0, 212, 255, 0.3);
        `;
        
        // Ensure card has relative positioning
        if (getComputedStyle(card).position === 'static') {
            card.style.position = 'relative';
        }
        
        card.appendChild(indicator);
    }

    addHoverEffects(card) {
        const indicator = card.querySelector('.nav-indicator');
        
        const mouseEnterHandler = () => {
            card.style.transform = 'translateY(-4px)';
            card.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
            
            if (indicator) {
                indicator.style.opacity = '1';
                indicator.style.transform = 'translateX(0)';
            }
        };
        
        const mouseLeaveHandler = () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '';
            
            if (indicator) {
                indicator.style.opacity = '0';
                indicator.style.transform = 'translateX(10px)';
            }
        };
        
        // Remove existing listeners
        card.removeEventListener('mouseenter', mouseEnterHandler);
        card.removeEventListener('mouseleave', mouseLeaveHandler);
        
        // Add hover effects
        card.addEventListener('mouseenter', mouseEnterHandler);
        card.addEventListener('mouseleave', mouseLeaveHandler);
        
        // Ensure smooth transitions
        card.style.transition = 'all 0.3s ease';
    }

    navigateToArticle(articleId) {
        console.log(`🔗 Navigating to article: ${articleId}`);
        
        // Navigate to article.html with article ID parameter
        window.location.href = `article.html?id=${articleId}`;
    }

    enhanceExistingCards() {
        // Enhance any existing article cards that might be on the page
        const existingCards = document.querySelectorAll('[data-article-id]');
        
        existingCards.forEach(card => {
            const articleId = card.dataset.articleId;
            if (articleId) {
                this.makeCardClickable(card, articleId);
                this.addHoverEffects(card);
            }
        });
    }

    // Method to create a new article card (can be used by other scripts)
    createArticleCard(article) {
        const card = document.createElement('div');
        card.className = 'blog-card enhanced-card';
        card.dataset.articleId = article.id;
        
        card.innerHTML = `
            <div class="card-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
                <div class="card-category">${article.category}</div>
            </div>
            <div class="card-content">
                <h3 class="card-title">${article.title}</h3>
                <p class="card-excerpt">${article.excerpt}</p>
                <div class="card-meta">
                    <div class="author-info">
                        <img src="${article.author.avatar}" alt="${article.author.name}" class="author-avatar">
                        <div>
                            <div class="author-name">${article.author.name}</div>
                            <div class="author-title">${article.author.title}</div>
                        </div>
                    </div>
                    <div class="card-stats">
                        <span class="read-time">
                            <i class="fas fa-clock"></i>
                            ${article.readTime} min read
                        </span>
                        <span class="card-date">${this.formatDate(article.date)}</span>
                    </div>
                </div>
            </div>
        `;
        
        // Add styling
        card.style.cssText = `
            background: var(--bg-card, white);
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            position: relative;
        `;
        
        // Make it interactive
        this.makeCardClickable(card, article.id);
        this.addHoverEffects(card);
        this.addDifficultyIndicator(card, article.difficulty);
        this.addTagsToCard(card, article.tags);
        
        return card;
    }

    // Method to populate a container with article cards
    populateArticleContainer(containerId, articles = null) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        const articlesToShow = articles || window.ArticleDatabase.getAllArticles();
        
        container.innerHTML = '';
        
        articlesToShow.forEach(article => {
            const card = this.createArticleCard(article);
            container.appendChild(card);
        });
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
}

// Add required CSS styles for enhanced cards
const style = document.createElement('style');
style.textContent = `
    .enhanced-card {
        cursor: pointer !important;
        user-select: none;
        position: relative;
    }
    
    .enhanced-card .card-image {
        position: relative;
        overflow: hidden;
    }
    
    .enhanced-card .card-image img {
        transition: transform 0.3s ease;
    }
    
    .enhanced-card:hover .card-image img {
        transform: scale(1.05);
    }
    
    .enhanced-card .card-category {
        position: absolute;
        top: 12px;
        left: 12px;
        background: var(--accent-primary, #0ea5e9);
        color: white;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 0.8rem;
        font-weight: 500;
        z-index: 2;
    }
    
    .enhanced-card .card-content {
        padding: 20px;
    }
    
    .enhanced-card .card-title {
        margin: 0 0 12px 0;
        font-size: 1.2rem;
        font-weight: 600;
        line-height: 1.4;
        color: var(--text-primary, #1f2937);
    }
    
    .enhanced-card .card-excerpt {
        margin: 0 0 16px 0;
        color: var(--text-secondary, #6b7280);
        line-height: 1.6;
        font-size: 0.9rem;
    }
    
    .enhanced-card .card-meta {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        gap: 12px;
        flex-wrap: wrap;
    }
    
    .enhanced-card .author-info {
        display: flex;
        align-items: center;
        gap: 8px;
    }
    
    .enhanced-card .author-avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        object-fit: cover;
    }
    
    .enhanced-card .author-name {
        font-size: 0.85rem;
        font-weight: 500;
        color: var(--text-primary, #1f2937);
    }
    
    .enhanced-card .author-title {
        font-size: 0.75rem;
        color: var(--text-muted, #9ca3af);
    }
    
    .enhanced-card .card-stats {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 4px;
    }
    
    .enhanced-card .read-time,
    .enhanced-card .card-date {
        font-size: 0.8rem;
        color: var(--text-muted, #9ca3af);
        display: flex;
        align-items: center;
        gap: 4px;
    }
    
    .enhanced-card .nav-indicator {
        pointer-events: none;
    }
    
    @media (max-width: 768px) {
        .enhanced-card .card-meta {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
        }
        
        .enhanced-card .card-stats {
            align-items: flex-start;
        }
    }
`;
document.head.appendChild(style);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.ArticleNavigation = new ArticleNavigation();
    });
} else {
    window.ArticleNavigation = new ArticleNavigation();
}

console.log('🔗 Article Navigation system loaded');