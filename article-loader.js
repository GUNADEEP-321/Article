// Article Loader - Load specific articles based on URL parameters
class ArticleLoader {
    constructor() {
        this.currentArticle = null;
        this.init();
    }

    init() {
        console.log('📖 Article Loader initializing...');
        
        // Check if ArticleDatabase is available
        if (!window.ArticleDatabase) {
            console.error('❌ ArticleDatabase not found! Make sure article-database.js is loaded first.');
            this.showError('Database not available');
            return;
        }
        
        this.setupEventListeners();
        this.loadArticleFromURL();
        
        console.log('✅ Article Loader ready');
    }

    setupEventListeners() {
        // Handle browser back/forward navigation
        window.addEventListener('popstate', (event) => {
            this.loadArticleFromURL();
        });

        // Handle back to home button
        const backToHomeBtn = document.getElementById('backToHome');
        if (backToHomeBtn) {
            backToHomeBtn.addEventListener('click', () => {
                window.location.href = 'index.html';
            });
        }

        // Handle error state back button
        const backToHomeError = document.getElementById('backToHomeError');
        if (backToHomeError) {
            backToHomeError.addEventListener('click', () => {
                window.location.href = 'index.html';
            });
        }

        // Handle article navigation buttons
        this.setupNavigationButtons();
    }

    setupNavigationButtons() {
        const prevBtn = document.getElementById('prevArticleBtn');
        const nextBtn = document.getElementById('nextArticleBtn');

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                this.navigateToPreviousArticle();
            });

            nextBtn.addEventListener('click', () => {
                this.navigateToNextArticle();
            });
        }
    }

    loadArticleFromURL() {
        const articleId = this.getArticleIdFromURL();
        
        if (!articleId) {
            // No article ID specified, redirect to home or show default
            console.log('📄 No article ID in URL, redirecting to home');
            window.location.href = 'index.html';
            return;
        }

        this.loadArticle(articleId);
    }

    getArticleIdFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('id');
    }

    loadArticle(articleId) {
        console.log(`📖 Loading article: ${articleId}`);
        
        // Show loading state
        this.showLoadingState();
        
        // Get article from database
        const article = window.ArticleDatabase.getArticle(articleId);
        
        if (!article) {
            console.error(`❌ Article not found: ${articleId}`);
            this.showError('Article not found');
            return;
        }

        // Simulate loading delay for better UX
        setTimeout(() => {
            this.displayArticle(article);
            this.hideLoadingState();
            this.currentArticle = article;
            
            // Update browser history if needed
            this.updateBrowserHistory(articleId);
            
            // Initialize reading progress tracking
            this.initializeReadingProgress();
            
            console.log(`✅ Article loaded: ${article.title}`);
        }, 800);
    }

    displayArticle(article) {
        // Update page title and meta tags
        this.updatePageMeta(article);
        
        // Update breadcrumb
        this.updateBreadcrumb(article);
        
        // Update article meta information
        this.updateArticleMeta(article);
        
        // Update title and subtitle
        this.updateTitleAndSubtitle(article);
        
        // Update article image
        this.updateArticleImage(article);
        
        // Update author information
        this.updateAuthorInfo(article);
        
        // Update article content
        this.updateArticleContent(article);
        
        // Update tags
        this.updateTags(article);
        
        // Update navigation buttons
        this.updateNavigationButtons();
        
        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    updatePageMeta(article) {
        // Update page title
        document.title = `${article.title} - TechBlog`;
        
        // Update meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', article.excerpt);
        }
        
        // Update Open Graph tags
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const ogDescription = document.querySelector('meta[property="og:description"]');
        const ogImage = document.querySelector('meta[property="og:image"]');
        
        if (ogTitle) ogTitle.setAttribute('content', `${article.title} - TechBlog`);
        if (ogDescription) ogDescription.setAttribute('content', article.excerpt);
        if (ogImage) ogImage.setAttribute('content', article.image);
    }

    updateBreadcrumb(article) {
        const breadcrumbCategory = document.getElementById('breadcrumbCategory');
        if (breadcrumbCategory) {
            breadcrumbCategory.textContent = article.category;
        }
    }

    updateArticleMeta(article) {
        const articleCategory = document.getElementById('articleCategory');
        const articleDate = document.getElementById('articleDate');
        const articleReadTime = document.getElementById('articleReadTime');
        const difficultySpan = document.querySelector('.article-difficulty span');
        
        if (articleCategory) articleCategory.textContent = article.category;
        if (articleDate) articleDate.textContent = this.formatDate(article.date);
        if (articleReadTime) articleReadTime.textContent = `${article.readTime} min read`;
        if (difficultySpan) difficultySpan.textContent = article.difficulty;
    }

    updateTitleAndSubtitle(article) {
        const articleTitle = document.getElementById('articleTitle');
        const articleSubtitle = document.getElementById('articleSubtitle');
        const articleLead = document.getElementById('articleLead');
        
        if (articleTitle) {
            this.animateTextUpdate(articleTitle, article.title);
        }
        
        if (articleSubtitle) {
            this.animateTextUpdate(articleSubtitle, article.excerpt);
        }
        
        if (articleLead) {
            this.animateTextUpdate(articleLead, article.excerpt);
        }
    }

    updateArticleImage(article) {
        const articleImage = document.getElementById('articleImage');
        const imageCaption = document.getElementById('imageCaption');
        
        if (articleImage) {
            articleImage.style.opacity = '0';
            setTimeout(() => {
                articleImage.src = article.image;
                articleImage.alt = article.title;
                articleImage.style.transition = 'opacity 0.6s ease';
                articleImage.style.opacity = '1';
            }, 300);
        }
        
        if (imageCaption) {
            imageCaption.textContent = article.imageCaption;
        }
    }

    updateAuthorInfo(article) {
        const authorName = document.getElementById('authorName');
        const authorAvatar = document.getElementById('authorAvatar');
        const authorTitle = document.querySelector('.author-title');
        
        if (authorName) authorName.textContent = article.author.name;
        if (authorTitle) authorTitle.textContent = article.author.title;
        
        if (authorAvatar) {
            authorAvatar.style.opacity = '0';
            setTimeout(() => {
                authorAvatar.src = article.author.avatar;
                authorAvatar.alt = `${article.author.name} Avatar`;
                authorAvatar.style.transition = 'opacity 0.6s ease';
                authorAvatar.style.opacity = '1';
            }, 200);
        }
    }

    updateArticleContent(article) {
        const articleContent = document.getElementById('articleContent');
        
        if (articleContent) {
            articleContent.style.opacity = '0';
            articleContent.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                articleContent.innerHTML = article.content;
                articleContent.style.transition = 'all 0.8s ease';
                articleContent.style.opacity = '1';
                articleContent.style.transform = 'translateY(0)';
                
                // Initialize syntax highlighting if available
                if (window.Prism) {
                    window.Prism.highlightAllUnder(articleContent);
                }
                
            }, 400);
        }
    }

    updateTags(article) {
        const tagsContainer = document.getElementById('articleTags');
        if (!tagsContainer) return;
        
        tagsContainer.style.opacity = '0';
        
        setTimeout(() => {
            tagsContainer.innerHTML = article.tags.map(tag => 
                `<span class="tag"><span>${tag}</span></span>`
            ).join('');
            
            tagsContainer.style.transition = 'opacity 0.6s ease';
            tagsContainer.style.opacity = '1';
        }, 500);
    }

    updateNavigationButtons() {
        const allArticles = window.ArticleDatabase.getAllArticles();
        const currentIndex = allArticles.findIndex(article => article.id === this.currentArticle.id);
        
        const prevBtn = document.getElementById('prevArticleBtn');
        const nextBtn = document.getElementById('nextArticleBtn');
        
        if (prevBtn && nextBtn) {
            // Update button states
            if (currentIndex > 0) {
                prevBtn.style.opacity = '1';
                prevBtn.style.pointerEvents = 'auto';
                const prevArticle = allArticles[currentIndex - 1];
                prevBtn.title = `Previous: ${prevArticle.title}`;
            } else {
                prevBtn.style.opacity = '0.5';
                prevBtn.style.pointerEvents = 'none';
                prevBtn.title = 'No previous article';
            }
            
            if (currentIndex < allArticles.length - 1) {
                nextBtn.style.opacity = '1';
                nextBtn.style.pointerEvents = 'auto';
                const nextArticle = allArticles[currentIndex + 1];
                nextBtn.title = `Next: ${nextArticle.title}`;
            } else {
                nextBtn.style.opacity = '0.5';
                nextBtn.style.pointerEvents = 'none';
                nextBtn.title = 'No next article';
            }
        }
    }

    animateTextUpdate(element, newText) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.textContent = newText;
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 150);
    }

    showLoadingState() {
        const loadingState = document.getElementById('loadingState');
        const articleDetails = document.getElementById('articleDetails');
        const errorState = document.getElementById('errorState');
        
        if (loadingState) loadingState.style.display = 'block';
        if (articleDetails) articleDetails.style.display = 'none';
        if (errorState) errorState.style.display = 'none';
    }

    hideLoadingState() {
        const loadingState = document.getElementById('loadingState');
        const articleDetails = document.getElementById('articleDetails');
        
        if (loadingState) loadingState.style.display = 'none';
        if (articleDetails) articleDetails.style.display = 'block';
    }

    showError(message) {
        const errorState = document.getElementById('errorState');
        const articleDetails = document.getElementById('articleDetails');
        const loadingState = document.getElementById('loadingState');
        
        if (errorState) {
            errorState.style.display = 'block';
            const errorMessage = errorState.querySelector('p');
            if (errorMessage) {
                errorMessage.textContent = message || 'We couldn\'t find the article you\'re looking for.';
            }
        }
        
        if (articleDetails) articleDetails.style.display = 'none';
        if (loadingState) loadingState.style.display = 'none';
    }

    initializeReadingProgress() {
        // Initialize reading progress tracking
        const progressFill = document.getElementById('progressFill');
        if (!progressFill) return;
        
        // Reset progress
        progressFill.style.width = '0%';
        
        // Track scroll progress
        const updateProgress = () => {
            const articleContent = document.getElementById('articleContent');
            if (!articleContent) return;
            
            const contentHeight = articleContent.offsetHeight;
            const windowHeight = window.innerHeight;
            const scrollTop = window.pageYOffset;
            const contentTop = articleContent.offsetTop;
            
            const progress = Math.min(
                Math.max((scrollTop - contentTop + windowHeight) / contentHeight, 0),
                1
            );
            
            progressFill.style.width = `${progress * 100}%`;
        };
        
        // Throttled scroll handler
        let ticking = false;
        const scrollHandler = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    updateProgress();
                    ticking = false;
                });
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', scrollHandler);
        
        // Initial progress update
        setTimeout(updateProgress, 100);
    }

    navigateToPreviousArticle() {
        const allArticles = window.ArticleDatabase.getAllArticles();
        const currentIndex = allArticles.findIndex(article => article.id === this.currentArticle.id);
        
        if (currentIndex > 0) {
            const prevArticle = allArticles[currentIndex - 1];
            this.navigateToArticle(prevArticle.id);
        }
    }

    navigateToNextArticle() {
        const allArticles = window.ArticleDatabase.getAllArticles();
        const currentIndex = allArticles.findIndex(article => article.id === this.currentArticle.id);
        
        if (currentIndex < allArticles.length - 1) {
            const nextArticle = allArticles[currentIndex + 1];
            this.navigateToArticle(nextArticle.id);
        }
    }

    navigateToArticle(articleId) {
        // Update URL without page reload
        const newURL = `${window.location.pathname}?id=${articleId}`;
        window.history.pushState({ articleId }, '', newURL);
        
        // Load the new article
        this.loadArticle(articleId);
    }

    updateBrowserHistory(articleId) {
        const currentURL = new URL(window.location);
        const currentParam = currentURL.searchParams.get('id');
        
        if (currentParam !== articleId) {
            const newURL = `${window.location.pathname}?id=${articleId}`;
            window.history.replaceState({ articleId }, '', newURL);
        }
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Public method to load specific article (can be called externally)
    loadSpecificArticle(articleId) {
        this.navigateToArticle(articleId);
    }

    // Get current article info
    getCurrentArticle() {
        return this.currentArticle;
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.ArticleLoader = new ArticleLoader();
    });
} else {
    window.ArticleLoader = new ArticleLoader();
}

console.log('📖 Article Loader system loaded');