// Dynamic Article Loader - Updates articles every 10 minutes
class DynamicArticleLoader {
    constructor() {
        this.updateInterval = 10 * 60 * 1000; // 10 minutes in milliseconds
        this.currentArticleIndex = 0;
        this.articles = [];
        this.intervalId = null;
        this.countdownIntervalId = null;
        this.lastUpdateTime = null;
        
        this.init();
    }

    init() {
        console.log('📰 Dynamic Article Loader initializing...');
        
        this.loadArticleDatabase();
        this.startAutoUpdate();
        this.startCountdownTimer();
        this.setupEventListeners();
        this.displayCurrentArticle();
        
        console.log('✅ Dynamic Article Loader ready - Updates every 10 minutes');
    }

    loadArticleDatabase() {
        // Simulated article database - In production, this would come from an API
        this.articles = [
            {
                id: 1,
                category: "AI & ML",
                title: "The Rise of Artificial General Intelligence in 2025",
                subtitle: "Exploring the latest breakthroughs in AGI development and their implications for humanity",
                author: {
                    name: "Dr. Sarah Chen",
                    title: "AI Research Director",
                    avatar: "https://images.unsplash.com/photo-1494790108755-2616b5b8dd56?w=150&h=150&fit=crop&crop=face"
                },
                date: "2024-12-15",
                readTime: 25,
                difficulty: "Advanced",
                image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
                imageCaption: "AGI systems demonstrating human-level reasoning capabilities",
                lead: "Artificial General Intelligence represents the next frontier in AI development, promising systems that can match human cognitive abilities across diverse domains.",
                content: `
                    <h2>Introduction to Artificial General Intelligence</h2>
                    <p>Artificial General Intelligence (AGI) represents a paradigm shift from narrow AI systems to machines capable of understanding, learning, and applying knowledge across diverse domains with human-level proficiency. Unlike current AI systems that excel in specific tasks, AGI aims to replicate the flexibility and adaptability of human intelligence.</p>
                    
                    <p>The concept of AGI has been a cornerstone of artificial intelligence research since the field's inception in the 1950s. However, recent advances in machine learning, neural networks, and computational power have brought us closer to this goal than ever before. This article provides a comprehensive examination of the current state of AGI research, the challenges that remain, and the potential implications for humanity.</p>
                    
                    <h2>Historical Context and Evolution</h2>
                    <p>The journey toward AGI began with the Dartmouth Conference in 1956, where John McCarthy, Marvin Minsky, and other pioneers first coined the term "artificial intelligence." Early researchers were optimistic about achieving human-level AI within decades, but the complexity of intelligence proved far greater than initially anticipated.</p>
                    
                    <p>The field experienced several "AI winters" - periods of reduced funding and interest - as early approaches failed to deliver on their promises. Rule-based expert systems dominated the 1980s, followed by statistical and probabilistic methods in the 1990s. The breakthrough came in the 2010s with deep learning and neural networks, which demonstrated unprecedented capabilities in pattern recognition, natural language processing, and game-playing.</p>
                    
                    <h3>Key Milestones in AI Development</h3>
                    <ul>
                        <li><strong>1950s-1960s:</strong> Foundational work on neural networks and symbolic AI</li>
                        <li><strong>1970s-1980s:</strong> Expert systems and knowledge representation</li>
                        <li><strong>1990s-2000s:</strong> Statistical machine learning and probabilistic reasoning</li>
                        <li><strong>2010s:</strong> Deep learning revolution and breakthrough applications</li>
                        <li><strong>2020s:</strong> Large language models and multimodal AI systems</li>
                    </ul>
                    
                    <h2>Current State of AGI Research</h2>
                    <p>Today's AI landscape is dominated by large-scale neural networks that demonstrate remarkable capabilities across various domains. Large Language Models (LLMs) like GPT-4, Claude, and PaLM have shown impressive performance in natural language understanding, reasoning, and generation. However, these systems still fall short of true general intelligence.</p>
                    
                    <h3>Breakthrough Technologies</h3>
                    <p>Several key technologies are driving progress toward AGI:</p>
                    
                    <h4>1. Transformer Architecture</h4>
                    <p>The transformer architecture, introduced in 2017, revolutionized natural language processing and has since been adapted for various modalities including vision, audio, and multimodal tasks. The attention mechanism allows models to focus on relevant parts of input sequences, enabling better understanding of context and relationships.</p>
                    
                    <h4>2. Foundation Models</h4>
                    <p>Foundation models are large-scale, pre-trained models that can be adapted for various downstream tasks. These models demonstrate emergent capabilities - behaviors and skills that weren't explicitly programmed but arise from scale and training. Examples include few-shot learning, in-context learning, and chain-of-thought reasoning.</p>
                    
                    <h4>3. Multimodal AI</h4>
                    <p>Modern AI systems are increasingly multimodal, processing and generating content across text, images, audio, and video. Systems like GPT-4V, DALL-E 3, and Midjourney demonstrate the potential for AI to understand and create content across multiple modalities, bringing us closer to human-like perception and interaction.</p>
                    
                    <h4>4. Reinforcement Learning from Human Feedback (RLHF)</h4>
                    <p>RLHF has become crucial for aligning AI systems with human values and preferences. This technique allows models to learn from human feedback, improving their helpfulness, harmlessness, and honesty. It's been instrumental in creating AI assistants that are more useful and aligned with human intentions.</p>
                    
                    <h2>Challenges on the Path to AGI</h2>
                    <p>Despite remarkable progress, several fundamental challenges remain on the path to AGI:</p>
                    
                    <h3>1. Common Sense Reasoning</h3>
                    <p>Current AI systems often struggle with common sense reasoning - the ability to understand implicit knowledge about how the world works. While humans effortlessly navigate everyday situations using background knowledge, AI systems may fail at seemingly simple tasks that require understanding of physics, causality, or social norms.</p>
                    
                    <h3>2. Transfer Learning and Generalization</h3>
                    <p>True AGI requires the ability to transfer knowledge from one domain to another seamlessly. While current models show some transfer capabilities, they often struggle to generalize knowledge across significantly different contexts or adapt to entirely new domains without extensive retraining.</p>
                    
                    <h3>3. Causal Understanding</h3>
                    <p>Most current AI systems excel at finding correlations but struggle with understanding causation. True intelligence requires understanding cause-and-effect relationships, enabling prediction and intervention in complex systems.</p>
                    
                    <h3>4. Continual Learning</h3>
                    <p>Humans continuously learn throughout their lives without forgetting previously acquired knowledge. Current AI systems suffer from catastrophic forgetting - the tendency to lose previously learned information when learning new tasks. Solving this challenge is crucial for developing truly intelligent systems.</p>
                    
                    <h3>5. Computational Efficiency</h3>
                    <p>The human brain operates on approximately 20 watts of power, yet current large AI models require thousands of times more energy for training and inference. Achieving AGI will likely require significant improvements in computational efficiency and novel architectures inspired by biological systems.</p>
                    
                    <blockquote>
                        "The path to AGI is not just about scaling current approaches, but fundamentally rethinking how we build intelligent systems that can reason, learn, and adapt like humans."
                    </blockquote>
                    
                    <h2>Emerging Approaches and Paradigms</h2>
                    <p>Researchers are exploring various novel approaches to overcome current limitations:</p>
                    
                    <h3>1. Neurosymbolic AI</h3>
                    <p>This approach combines neural networks with symbolic reasoning, attempting to merge the pattern recognition capabilities of deep learning with the logical reasoning abilities of symbolic AI. Systems like Neural Module Networks and Graph Neural Networks represent early examples of this integration.</p>
                    
                    <h3>2. Cognitive Architectures</h3>
                    <p>Cognitive architectures aim to model human cognitive processes more directly. Systems like ACT-R, SOAR, and Sigma attempt to replicate the structure and function of human cognition, providing frameworks for building more human-like AI systems.</p>
                    
                    <h3>3. Meta-Learning</h3>
                    <p>Meta-learning, or "learning to learn," focuses on developing systems that can quickly adapt to new tasks with minimal data. This approach is inspired by humans' ability to rapidly acquire new skills by leveraging previous learning experiences.</p>
                    
                    <h3>4. Embodied AI</h3>
                    <p>Some researchers argue that true intelligence requires embodiment - interaction with the physical world through sensors and actuators. Embodied AI systems learn through interaction with their environment, potentially developing more grounded understanding of concepts and causality.</p>
                    
                    <h2>Implications and Societal Impact</h2>
                    <p>The development of AGI will have profound implications for society, economy, and human existence. Economic transformation could automate virtually any cognitive task, potentially displacing many jobs while creating new opportunities. This transformation will require careful management to ensure benefits are distributed equitably and society adapts to new economic realities.</p>
                    
                    <p>AGI systems could accelerate scientific discovery by processing vast amounts of data, generating hypotheses, and even conducting automated experiments. This could lead to breakthroughs in medicine, materials science, climate change, and other critical areas. However, the development of AGI also raises important questions about AI safety, alignment, and control.</p>
                    
                    <h2>Timeline and Future Prospects</h2>
                    <p>Predicting when AGI will be achieved is notoriously difficult, with expert opinions varying widely. Some researchers believe AGI could be achieved within the next decade, while others suggest it may take several more decades or even centuries. Recent surveys of AI researchers suggest a median estimate of AGI being achieved sometime between 2030 and 2050, though there's significant uncertainty around these predictions.</p>
                    
                    <p>As we approach the possibility of AGI, it's crucial to prepare for its implications through education and workforce development, governance and regulation, and continued research into AGI safety. The journey toward AGI is not just about creating intelligent machines, but about understanding intelligence itself and our place in a world where artificial minds may soon match and exceed human cognitive capabilities.</p>
                    
                    <h2>Conclusion</h2>
                    <p>The development of Artificial General Intelligence represents one of the most significant technological challenges and opportunities of our time. While substantial obstacles remain, recent progress brings us closer to this goal than ever before. Success in developing AGI will require not just technological breakthroughs, but also careful consideration of safety, ethics, and societal impact. The decisions we make today about AGI development will shape the future of human civilization for generations to come.</p>
                `,
                tags: ["Artificial Intelligence", "AGI", "Machine Learning", "Future Tech", "Research"]
            },
            {
                id: 2,
                category: "Web Development",
                title: "Next.js 15: Revolutionary Features for Modern Web Apps",
                subtitle: "Discover the game-changing capabilities that make Next.js 15 the ultimate React framework",
                author: {
                    name: "Alex Rodriguez",
                    title: "Senior Full-Stack Developer",
                    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                },
                date: "2024-12-15",
                readTime: 6,
                difficulty: "Intermediate",
                image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
                imageCaption: "Next.js 15 bringing new possibilities to web development",
                lead: "Next.js 15 introduces groundbreaking features that streamline development while enhancing performance and user experience.",
                content: `
                    <h2>What's New in Next.js 15</h2>
                    <p>Next.js 15 brings revolutionary improvements to React development, focusing on performance, developer experience, and production optimization.</p>
                    
                    <h3>Key Features</h3>
                    <ul>
                        <li>Enhanced App Router with improved file-based routing</li>
                        <li>Advanced Server Components with better streaming</li>
                        <li>Optimized build system with 40% faster compilation</li>
                        <li>Built-in performance monitoring and analytics</li>
                    </ul>
                    
                    <blockquote>
                        "Next.js 15 represents the evolution of React development, making complex applications simpler to build and deploy."
                    </blockquote>
                    
                    <h3>Migration Guide</h3>
                    <p>Upgrading to Next.js 15 is straightforward with automated migration tools and comprehensive documentation for breaking changes.</p>
                `,
                tags: ["Next.js", "React", "Web Development", "JavaScript", "Framework"]
            },
            {
                id: 3,
                category: "Cybersecurity",
                title: "Zero-Trust Security: The Future of Enterprise Protection",
                subtitle: "How zero-trust architecture is revolutionizing cybersecurity in the age of remote work",
                author: {
                    name: "Maria Johnson",
                    title: "Cybersecurity Architect",
                    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face"
                },
                date: "2024-12-15",
                readTime: 10,
                difficulty: "Advanced",
                image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop",
                imageCaption: "Zero-trust security protecting modern enterprise networks",
                lead: "Zero-trust security models are becoming essential as organizations adapt to distributed workforces and cloud-first architectures.",
                content: `
                    <h2>Understanding Zero-Trust Security</h2>
                    <p>Zero-trust security operates on the principle of "never trust, always verify," fundamentally changing how we approach network security and access control.</p>
                    
                    <h3>Core Principles</h3>
                    <ul>
                        <li>Identity verification for every user and device</li>
                        <li>Least-privilege access policies</li>
                        <li>Continuous monitoring and validation</li>
                        <li>Micro-segmentation of network resources</li>
                    </ul>
                    
                    <blockquote>
                        "In a zero-trust world, security is not a perimeter but a continuous process of verification and validation."
                    </blockquote>
                    
                    <h3>Implementation Strategy</h3>
                    <p>Successful zero-trust implementation requires careful planning, gradual rollout, and comprehensive employee training.</p>
                `,
                tags: ["Cybersecurity", "Zero Trust", "Enterprise Security", "Network Security", "Remote Work"]
            },
            {
                id: 4,
                category: "Mobile Development",
                title: "Flutter 4.0: Cross-Platform Development Reimagined",
                subtitle: "Exploring Flutter's latest innovations in mobile, web, and desktop application development",
                author: {
                    name: "David Kim",
                    title: "Mobile Development Lead",
                    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
                },
                date: "2024-12-15",
                readTime: 7,
                difficulty: "Intermediate",
                image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop",
                imageCaption: "Flutter 4.0 enabling seamless cross-platform development",
                lead: "Flutter 4.0 pushes the boundaries of cross-platform development with enhanced performance and expanded platform support.",
                content: `
                    <h2>Flutter 4.0 Breakthrough Features</h2>
                    <p>Flutter 4.0 introduces significant improvements in performance, developer tools, and cross-platform capabilities that redefine mobile development.</p>
                    
                    <h3>Major Improvements</h3>
                    <ul>
                        <li>50% faster app startup times</li>
                        <li>Enhanced web performance with WebAssembly support</li>
                        <li>Improved desktop application development</li>
                        <li>Advanced debugging and profiling tools</li>
                    </ul>
                    
                    <blockquote>
                        "Flutter 4.0 proves that cross-platform development doesn't mean compromising on performance or user experience."
                    </blockquote>
                    
                    <h3>Migration Benefits</h3>
                    <p>Teams upgrading to Flutter 4.0 report significant improvements in development velocity and application performance across all platforms.</p>
                `,
                tags: ["Flutter", "Mobile Development", "Cross-Platform", "Dart", "App Development"]
            },
            {
                id: 5,
                category: "Cloud Computing",
                title: "Serverless Architecture: Building Scalable Applications",
                subtitle: "Master serverless computing patterns for building highly scalable and cost-effective applications",
                author: {
                    name: "Emily Zhang",
                    title: "Cloud Solutions Architect",
                    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
                },
                date: "2024-12-15",
                readTime: 9,
                difficulty: "Advanced",
                image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
                imageCaption: "Serverless architecture powering modern cloud applications",
                lead: "Serverless computing transforms how we build and deploy applications, offering unprecedented scalability with minimal operational overhead.",
                content: `
                    <h2>The Serverless Revolution</h2>
                    <p>Serverless architecture abstracts infrastructure management, allowing developers to focus on business logic while achieving automatic scaling and pay-per-use pricing.</p>
                    
                    <h3>Serverless Benefits</h3>
                    <ul>
                        <li>Automatic scaling based on demand</li>
                        <li>Zero server management overhead</li>
                        <li>Pay-only-for-execution pricing model</li>
                        <li>Built-in high availability and fault tolerance</li>
                    </ul>
                    
                    <blockquote>
                        "Serverless computing enables teams to build and deploy applications at unprecedented speed while minimizing operational complexity."
                    </blockquote>
                    
                    <h3>Best Practices</h3>
                    <p>Successful serverless adoption requires understanding function design patterns, cold start optimization, and proper monitoring strategies.</p>
                `,
                tags: ["Serverless", "Cloud Computing", "AWS Lambda", "Azure Functions", "Architecture"]
            }
        ];
    }

    startAutoUpdate() {
        // Display current article immediately on load
        this.displayCurrentArticle();
        
        // Set up auto-update every 10 minutes
        this.intervalId = setInterval(() => {
            this.updateArticle();
        }, this.updateInterval);
        
        // Update last update time
        this.lastUpdateTime = new Date();
        this.updateLastUpdateDisplay();
    }

    startCountdownTimer() {
        this.countdownIntervalId = setInterval(() => {
            this.updateCountdownDisplay();
        }, 1000); // Update every second
    }

    updateCountdownDisplay() {
        const countdownElement = document.getElementById('countdown');
        if (!countdownElement || !this.lastUpdateTime) return;
        
        const timeUntilUpdate = this.getTimeUntilNextUpdate();
        
        if (timeUntilUpdate <= 0) {
            countdownElement.textContent = '00:00';
            return;
        }
        
        const minutes = Math.floor(timeUntilUpdate / (1000 * 60));
        const seconds = Math.floor((timeUntilUpdate % (1000 * 60)) / 1000);
        
        const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        countdownElement.textContent = formattedTime;
        
        // Add urgency styling when less than 1 minute remaining
        const timerElement = document.getElementById('nextUpdateTimer');
        if (timerElement) {
            if (timeUntilUpdate < 60000) { // Less than 1 minute
                timerElement.style.background = 'rgba(255, 107, 107, 0.1)';
                timerElement.style.borderColor = 'rgba(255, 107, 107, 0.3)';
                timerElement.style.color = '#ff6b6b';
            } else {
                timerElement.style.background = 'rgba(0, 212, 255, 0.1)';
                timerElement.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                timerElement.style.color = 'var(--accent-primary)';
            }
        }
    }

    updateArticle() {
        // Show updating status
        this.showUpdatingStatus();
        
        // Move to next article
        this.currentArticleIndex = (this.currentArticleIndex + 1) % this.articles.length;
        
        // Display new article with transition
        setTimeout(() => {
            this.displayCurrentArticle();
            this.hideUpdatingStatus();
        }, 1000);
        
        // Update timestamp
        this.lastUpdateTime = new Date();
        this.updateLastUpdateDisplay();
        
        // Show update notification
        this.showUpdateNotification();
        
        console.log(`📰 Article updated: ${this.getCurrentArticle().title}`);
    }

    showUpdatingStatus() {
        // Create or show update status indicator
        let statusElement = document.querySelector('.update-status');
        
        if (!statusElement) {
            statusElement = document.createElement('div');
            statusElement.className = 'update-status';
            statusElement.innerHTML = `
                <i class="fas fa-sync-alt" aria-hidden="true"></i>
                <span>Updating article content...</span>
            `;
            document.body.appendChild(statusElement);
        }
        
        // Show with animation
        setTimeout(() => {
            statusElement.classList.add('show');
        }, 100);
        
        // Add updating class to article
        const articleDetails = document.getElementById('articleDetails');
        if (articleDetails) {
            articleDetails.classList.add('article-updating');
        }
    }
    
    hideUpdatingStatus() {
        const statusElement = document.querySelector('.update-status');
        if (statusElement) {
            statusElement.classList.remove('show');
        }
        
        // Remove updating class from article
        const articleDetails = document.getElementById('articleDetails');
        if (articleDetails) {
            articleDetails.classList.remove('article-updating');
        }
    }

    displayCurrentArticle() {
        const article = this.getCurrentArticle();
        console.log('📝 Displaying article:', article.title);
        
        // Add loading transition
        this.showLoadingState();
        
        setTimeout(() => {
            this.updateArticleContent(article);
            this.hideLoadingState();
        }, 500);
    }

    updateArticleContent(article) {
        // Update meta information
        document.title = `${article.title} - TechBlog`;
        
        // Update breadcrumb
        const breadcrumbCategory = document.getElementById('breadcrumbCategory');
        if (breadcrumbCategory) {
            breadcrumbCategory.textContent = article.category;
        }
        
        // Update article meta
        const articleCategory = document.getElementById('articleCategory');
        const articleDate = document.getElementById('articleDate');
        const articleReadTime = document.getElementById('articleReadTime');
        
        if (articleCategory) articleCategory.textContent = article.category;
        if (articleDate) articleDate.textContent = this.formatDate(article.date);
        if (articleReadTime) articleReadTime.textContent = `${article.readTime} min read`;
        
        // Update difficulty
        const difficultySpan = document.querySelector('.article-difficulty span');
        if (difficultySpan) difficultySpan.textContent = article.difficulty;
        
        // Update title and subtitle
        const articleTitle = document.getElementById('articleTitle');
        const articleSubtitle = document.getElementById('articleSubtitle');
        
        if (articleTitle) {
            articleTitle.textContent = article.title;
            articleTitle.style.opacity = '0';
            articleTitle.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                articleTitle.style.transition = 'all 0.6s ease';
                articleTitle.style.opacity = '1';
                articleTitle.style.transform = 'translateY(0)';
            }, 100);
        }
        
        if (articleSubtitle) {
            articleSubtitle.textContent = article.subtitle;
            articleSubtitle.style.opacity = '0';
            articleSubtitle.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                articleSubtitle.style.transition = 'all 0.6s ease';
                articleSubtitle.style.opacity = '1';
                articleSubtitle.style.transform = 'translateY(0)';
            }, 200);
        }
        
        // Update image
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
        
        // Update author information
        const authorName = document.getElementById('authorName');
        const authorAvatar = document.getElementById('authorAvatar');
        
        if (authorName) authorName.textContent = article.author.name;
        if (authorAvatar) {
            authorAvatar.src = article.author.avatar;
            authorAvatar.alt = `${article.author.name} Avatar`;
        }
        
        const authorTitle = document.querySelector('.author-title');
        if (authorTitle) authorTitle.textContent = article.author.title;
        
        // Update lead section
        const articleLead = document.getElementById('articleLead');
        if (articleLead) {
            articleLead.textContent = article.lead;
        }
        
        // Update main content
        const articleContent = document.getElementById('articleContent');
        if (articleContent) {
            articleContent.style.opacity = '0';
            setTimeout(() => {
                articleContent.innerHTML = article.content;
                articleContent.style.transition = 'opacity 0.8s ease';
                articleContent.style.opacity = '1';
            }, 400);
        }
        
        // Update tags
        this.updateTags(article.tags);
        
        // Update progress bar (reset to 0)
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            progressFill.style.width = '0%';
        }
        
        // Update page meta tags
        this.updateMetaTags(article);
    }

    updateTags(tags) {
        const tagsContainer = document.getElementById('articleTags');
        if (!tagsContainer) return;
        
        tagsContainer.style.opacity = '0';
        
        setTimeout(() => {
            tagsContainer.innerHTML = tags.map(tag => 
                `<span class="tag"><span>${tag}</span></span>`
            ).join('');
            
            tagsContainer.style.transition = 'opacity 0.6s ease';
            tagsContainer.style.opacity = '1';
        }, 500);
    }

    updateMetaTags(article) {
        // Update meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', article.subtitle);
        }
        
        // Update Open Graph tags
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const ogDescription = document.querySelector('meta[property="og:description"]');
        const ogImage = document.querySelector('meta[property="og:image"]');
        
        if (ogTitle) ogTitle.setAttribute('content', `${article.title} - TechBlog`);
        if (ogDescription) ogDescription.setAttribute('content', article.subtitle);
        if (ogImage) ogImage.setAttribute('content', article.image);
    }

    showLoadingState() {
        const loadingState = document.getElementById('loadingState');
        const articleDetails = document.getElementById('articleDetails');
        
        if (loadingState && articleDetails) {
            articleDetails.style.opacity = '0.5';
            loadingState.style.display = 'block';
        }
    }

    hideLoadingState() {
        const loadingState = document.getElementById('loadingState');
        const articleDetails = document.getElementById('articleDetails');
        
        if (loadingState && articleDetails) {
            loadingState.style.display = 'none';
            articleDetails.style.opacity = '1';
        }
    }

    showUpdateNotification() {
        // Create update notification
        const notification = document.createElement('div');
        notification.className = 'update-notification-banner';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-sync-alt" aria-hidden="true"></i>
                <span>Article updated with fresh content!</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times" aria-hidden="true"></i>
                </button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 212, 255, 0.3);
            z-index: 1000;
            animation: slideInRight 0.5s ease;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutRight 0.5s ease';
                setTimeout(() => {
                    notification.remove();
                }, 500);
            }
        }, 5000);
        
        // Announce to screen readers
        if (window.AccessibilityEnhancer) {
            window.AccessibilityEnhancer.announce('Article content has been updated');
        }
    }

    updateLastUpdateDisplay() {
        // Add or update last update timestamp in the article meta
        let lastUpdateElement = document.querySelector('.last-updated');
        
        if (!lastUpdateElement) {
            lastUpdateElement = document.createElement('span');
            lastUpdateElement.className = 'last-updated';
            
            const articleMeta = document.querySelector('.article-meta');
            if (articleMeta) {
                lastUpdateElement.innerHTML = `
                    <i class="fas fa-clock" aria-hidden="true"></i>
                    <span>Updated: ${this.formatTime(this.lastUpdateTime)}</span>
                `;
                articleMeta.appendChild(lastUpdateElement);
            }
        } else {
            lastUpdateElement.querySelector('span').textContent = `Updated: ${this.formatTime(this.lastUpdateTime)}`;
        }
    }

    getCurrentArticle() {
        return this.articles[this.currentArticleIndex];
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    formatTime(date) {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    setupEventListeners() {
        // Add manual refresh button
        this.addRefreshButton();
        
        // Handle page visibility change
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                // Check if it's been more than 10 minutes since last update
                const timeSinceUpdate = Date.now() - this.lastUpdateTime.getTime();
                if (timeSinceUpdate >= this.updateInterval) {
                    this.updateArticle();
                }
            }
        });
    }

    addRefreshButton() {
        const refreshButton = document.createElement('button');
        refreshButton.className = 'manual-refresh-btn';
        refreshButton.innerHTML = `
            <i class="fas fa-sync-alt" aria-hidden="true"></i>
            <span>Refresh Article</span>
        `;
        
        refreshButton.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 20px;
            background: var(--accent-primary);
            color: white;
            border: none;
            padding: 12px 16px;
            border-radius: 25px;
            cursor: pointer;
            box-shadow: 0 4px 20px rgba(0, 212, 255, 0.3);
            transition: all 0.3s ease;
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 0.9rem;
            font-weight: 500;
        `;
        
        refreshButton.addEventListener('click', () => {
            this.updateArticle();
            
            // Add click animation
            refreshButton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                refreshButton.style.transform = 'scale(1)';
            }, 150);
        });
        
        refreshButton.addEventListener('mouseenter', () => {
            refreshButton.style.transform = 'translateY(-2px)';
            refreshButton.style.boxShadow = '0 6px 25px rgba(0, 212, 255, 0.4)';
        });
        
        refreshButton.addEventListener('mouseleave', () => {
            refreshButton.style.transform = 'translateY(0)';
            refreshButton.style.boxShadow = '0 4px 20px rgba(0, 212, 255, 0.3)';
        });
        
        document.body.appendChild(refreshButton);
    }

    // Public methods for external control
    pauseAutoUpdate() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        
        if (this.countdownIntervalId) {
            clearInterval(this.countdownIntervalId);
            this.countdownIntervalId = null;
        }
        
        // Update countdown display to show paused state
        const countdownElement = document.getElementById('countdown');
        if (countdownElement) {
            countdownElement.textContent = 'PAUSED';
        }
        
        console.log('📰 Auto-update paused');
    }

    resumeAutoUpdate() {
        if (!this.intervalId) {
            this.startAutoUpdate();
        }
        
        if (!this.countdownIntervalId) {
            this.startCountdownTimer();
        }
        
        console.log('📰 Auto-update resumed');
    }

    forceUpdate() {
        console.log('🔄 Manual refresh triggered');
        this.updateArticle();
    }

    getTimeUntilNextUpdate() {
        if (!this.lastUpdateTime) return this.updateInterval;
        
        const timeSinceUpdate = Date.now() - this.lastUpdateTime.getTime();
        return Math.max(0, this.updateInterval - timeSinceUpdate);
    }

    destroy() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }
        
        if (this.countdownIntervalId) {
            clearInterval(this.countdownIntervalId);
        }
        
        // Remove refresh button
        const refreshButton = document.querySelector('.manual-refresh-btn');
        if (refreshButton) {
            refreshButton.remove();
        }
        
        // Remove update status
        const statusElement = document.querySelector('.update-status');
        if (statusElement) {
            statusElement.remove();
        }
        
        console.log('📰 Dynamic Article Loader destroyed');
    }
}

// Add required CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .update-notification-banner .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .update-notification-banner .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 4px;
        border-radius: 4px;
        transition: background 0.2s ease;
    }
    
    .update-notification-banner .notification-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
    
    .last-updated {
        display: flex;
        align-items: center;
        gap: 6px;
        color: var(--text-muted);
        font-size: 0.85rem;
        background: var(--bg-tertiary);
        padding: 4px 8px;
        border-radius: 12px;
    }
    
    .manual-refresh-btn i {
        animation: none;
        transition: transform 0.3s ease;
    }
    
    .manual-refresh-btn:hover i {
        transform: rotate(180deg);
    }
`;
document.head.appendChild(style);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.DynamicArticleLoader = new DynamicArticleLoader();
    });
} else {
    window.DynamicArticleLoader = new DynamicArticleLoader();
}

console.log('📰 Dynamic Article Loader system loaded');