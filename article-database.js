// Article Database - Comprehensive articles for the TechBlog
class ArticleDatabase {
    constructor() {
        this.articles = new Map();
        this.initializeArticles();
    }

    initializeArticles() {
        const articles = [
            {
                id: 'agi-2025-comprehensive',
                category: 'AI & ML',
                title: 'The Rise of Artificial General Intelligence in 2025: A Comprehensive Analysis',
                excerpt: 'Exploring the latest breakthroughs in AGI development, their implications for humanity, and the roadmap to achieving human-level artificial intelligence.',
                author: {
                    name: 'Dr. Sarah Chen',
                    title: 'AI Research Director at Stanford',
                    avatar: 'https://picsum.photos/150/150?random=10'
                },
                date: '2024-12-15',
                readTime: 25,
                difficulty: 'Advanced',
                image: 'https://picsum.photos/800/400?random=1',
                imageCaption: 'AGI systems demonstrating human-level reasoning capabilities across multiple domains',
                tags: ['Artificial Intelligence', 'AGI', 'Machine Learning', 'Future Tech', 'Research', 'Neuroscience', 'Ethics'],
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
                    
                    <blockquote>
                        "The path to AGI is not just about scaling current approaches, but fundamentally rethinking how we build intelligent systems that can reason, learn, and adapt like humans."
                    </blockquote>
                    
                    <h2>Future Implications and Conclusion</h2>
                    <p>The development of AGI will have profound implications for society, economy, and human existence. As we approach this technological milestone, it's crucial to ensure that AGI development proceeds safely and benefits all of humanity. The journey toward AGI represents not just a technological achievement, but a fundamental step in understanding intelligence itself.</p>
                `
            },
            {
                id: 'nextjs-15-features',
                category: 'Web Development',
                title: 'Next.js 15: Revolutionary Features Transforming Modern Web Development',
                excerpt: 'Discover the game-changing capabilities that make Next.js 15 the ultimate React framework for building high-performance web applications.',
                author: {
                    name: 'Alex Rodriguez',
                    title: 'Senior Full-Stack Developer at Vercel',
                    avatar: 'https://picsum.photos/150/150?random=11'
                },
                date: '2024-12-14',
                readTime: 18,
                difficulty: 'Intermediate',
                image: 'https://picsum.photos/800/400?random=2',
                imageCaption: 'Next.js 15 bringing unprecedented possibilities to modern web development',
                tags: ['Next.js', 'React', 'Web Development', 'JavaScript', 'Framework', 'Performance'],
                content: `
                    <h2>Introduction to Next.js 15</h2>
                    <p>Next.js 15 represents a monumental leap forward in React application development, introducing revolutionary improvements that address long-standing challenges in web development while opening new possibilities for developers worldwide.</p>
                    
                    <h2>Revolutionary App Router Enhancements</h2>
                    <p>The App Router receives significant improvements in version 15, making it more powerful and developer-friendly with enhanced file-based routing, parallel routes with improved performance, and intercepting routes for better UX.</p>
                    
                    <h3>Enhanced File-Based Routing</h3>
                    <p>Next.js 15 introduces several improvements to the file-based routing system:</p>
                    
                    <h4>1. Parallel Routes with Improved Performance</h4>
                    <p>Parallel routes now support advanced caching strategies and streaming, allowing multiple route segments to load simultaneously while maintaining optimal performance. This feature is particularly useful for dashboard applications where different sections need to load independently.</p>
                    
                    <h4>2. Intercepting Routes for Better UX</h4>
                    <p>The new intercepting routes feature allows you to load a route within the context of the current layout, perfect for implementing modals, drawers, and other overlay interfaces without losing the current page state.</p>
                    
                    <h2>Performance Optimization Breakthroughs</h2>
                    <p>Next.js 15 introduces several groundbreaking performance optimizations:</p>
                    
                    <h3>1. Turbopack Stability and Production Ready</h3>
                    <p>Turbopack, the Rust-based bundler, is now stable and production-ready in Next.js 15. It provides:</p>
                    
                    <ul>
                        <li><strong>700x faster</strong> than Webpack for large applications</li>
                        <li><strong>10x faster</strong> Fast Refresh and Hot Module Replacement</li>
                        <li><strong>20x faster</strong> cold starts for development servers</li>
                        <li>Incremental compilation with intelligent caching</li>
                    </ul>
                    
                    <h3>2. Partial Prerendering (PPR)</h3>
                    <p>One of the most exciting features in Next.js 15 is Partial Prerendering, which combines the benefits of static and dynamic rendering:</p>
                    
                    <ul>
                        <li>Static shell renders instantly</li>
                        <li>Dynamic content streams in progressively</li>
                        <li>Optimal Core Web Vitals scores</li>
                        <li>Improved SEO performance</li>
                    </ul>
                    
                    <blockquote>
                        "Next.js 15 doesn't just improve performance; it fundamentally changes how we think about building fast, scalable web applications."
                    </blockquote>
                    
                    <h2>Developer Experience Revolution</h2>
                    <p>Next.js 15 prioritizes developer experience with enhanced TypeScript integration, improved type inference, better IDE support, and advanced debugging tools with built-in performance analytics.</p>
                    
                    <h2>Migration and Future</h2>
                    <p>Upgrading to Next.js 15 is designed to be straightforward with automatic codemods and gradual migration strategies. The future roadmap includes enhanced edge runtime capabilities and better integration with modern deployment platforms.</p>
                `
            },
            {
                id: 'zero-trust-security',
                category: 'Cybersecurity',
                title: 'Zero-Trust Security: The Future of Enterprise Protection in 2025',
                excerpt: 'How zero-trust architecture is revolutionizing cybersecurity in the age of remote work and distributed cloud infrastructures.',
                author: {
                    name: 'Maria Johnson',
                    title: 'Cybersecurity Architect at CyberShield',
                    avatar: 'https://picsum.photos/150/150?random=12'
                },
                date: '2024-12-13',
                readTime: 20,
                difficulty: 'Advanced',
                image: 'https://picsum.photos/800/400?random=3',
                imageCaption: 'Zero-trust security protecting modern enterprise networks from evolving threats',
                tags: ['Cybersecurity', 'Zero Trust', 'Enterprise Security', 'Network Security', 'Remote Work'],
                content: `
                    <h2>Understanding Zero-Trust Security</h2>
                    <p>Zero-trust security operates on the principle of "never trust, always verify," fundamentally changing how we approach network security and access control in modern enterprise environments.</p>
                    
                    <h2>The Evolution of Security Models</h2>
                    <p>Traditional perimeter-based security models are no longer sufficient in today's distributed work environment. With employees working from various locations and accessing cloud resources, the traditional network perimeter has essentially dissolved.</p>
                    
                    <h3>Core Principles of Zero Trust</h3>
                    <ul>
                        <li><strong>Identity verification</strong> for every user and device</li>
                        <li><strong>Least-privilege access</strong> policies</li>
                        <li><strong>Continuous monitoring</strong> and validation</li>
                        <li><strong>Micro-segmentation</strong> of network resources</li>
                        <li><strong>Assume breach</strong> mentality</li>
                    </ul>
                    
                    <h2>Implementation Framework</h2>
                    <p>Implementing zero-trust security requires a comprehensive approach that encompasses identity and access management, network security, data protection, and continuous monitoring.</p>
                    
                    <h3>1. Identity and Access Management (IAM)</h3>
                    <p>The foundation of zero trust lies in robust identity verification. This includes multi-factor authentication, privileged access management, and continuous identity verification throughout user sessions.</p>
                    
                    <h3>2. Network Micro-Segmentation</h3>
                    <p>Network micro-segmentation creates secure zones within the network, limiting lateral movement of threats and containing potential breaches to isolated segments.</p>
                    
                    <h3>3. Data Classification and Protection</h3>
                    <p>All data must be classified according to sensitivity levels, with appropriate protection measures applied including encryption, access controls, and data loss prevention.</p>
                    
                    <blockquote>
                        "In a zero-trust world, security is not a perimeter but a continuous process of verification and validation at every access point."
                    </blockquote>
                    
                    <h2>Benefits and Challenges</h2>
                    <p>Zero-trust architecture provides enhanced security posture, better compliance capabilities, and improved visibility into network activities. However, implementation can be complex and requires significant cultural and technological changes.</p>
                    
                    <h2>Real-World Implementation</h2>
                    <p>Successful zero-trust implementation requires careful planning, gradual rollout, stakeholder buy-in, and comprehensive employee training. Organizations should start with critical assets and expand coverage systematically.</p>
                    
                    <h2>Future of Zero Trust</h2>
                    <p>As cyber threats continue to evolve, zero-trust security will become increasingly important. Future developments include AI-powered threat detection, automated response systems, and enhanced user experience through seamless authentication.</p>
                `
            },
            {
                id: 'flutter-cross-platform',
                category: 'Mobile Development',
                title: 'Flutter 4.0: Cross-Platform Development Reimagined for 2025',
                excerpt: 'Exploring Flutter\'s latest innovations in mobile, web, and desktop application development with unprecedented performance improvements.',
                author: {
                    name: 'David Kim',
                    title: 'Mobile Development Lead at Google',
                    avatar: 'https://picsum.photos/150/150?random=13'
                },
                date: '2024-12-12',
                readTime: 16,
                difficulty: 'Intermediate',
                image: 'https://picsum.photos/800/400?random=4',
                imageCaption: 'Flutter 4.0 enabling seamless cross-platform development across all major platforms',
                tags: ['Flutter', 'Mobile Development', 'Cross-Platform', 'Dart', 'App Development'],
                content: `
                    <h2>Flutter 4.0 Breakthrough Features</h2>
                    <p>Flutter 4.0 introduces significant improvements in performance, developer tools, and cross-platform capabilities that redefine mobile and multi-platform development.</p>
                    
                    <h2>Performance Revolution</h2>
                    <p>Flutter 4.0 delivers unprecedented performance improvements across all platforms:</p>
                    
                    <h3>Major Performance Improvements</h3>
                    <ul>
                        <li><strong>50% faster</strong> app startup times</li>
                        <li><strong>Enhanced web performance</strong> with WebAssembly support</li>
                        <li><strong>Improved desktop</strong> application development</li>
                        <li><strong>Advanced debugging</strong> and profiling tools</li>
                        <li><strong>Reduced memory footprint</strong> by 30%</li>
                    </ul>
                    
                    <h2>Enhanced Development Experience</h2>
                    <p>Flutter 4.0 focuses heavily on improving the developer experience with better tooling, enhanced hot reload, and improved debugging capabilities.</p>
                    
                    <h3>New Developer Tools</h3>
                    <p>The latest release includes revolutionary developer tools that make building Flutter applications more efficient and enjoyable:</p>
                    
                    <h4>1. Enhanced Hot Reload</h4>
                    <p>Hot reload now supports more complex state preservation and faster iteration cycles, allowing developers to see changes instantly without losing application state.</p>
                    
                    <h4>2. Advanced Widget Inspector</h4>
                    <p>The widget inspector provides deeper insights into widget hierarchies, performance characteristics, and layout debugging.</p>
                    
                    <h2>Cross-Platform Excellence</h2>
                    <p>Flutter 4.0 delivers true cross-platform development capabilities:</p>
                    
                    <h3>Platform Support</h3>
                    <ul>
                        <li><strong>Mobile:</strong> iOS and Android with native performance</li>
                        <li><strong>Web:</strong> Progressive Web Apps with full feature parity</li>
                        <li><strong>Desktop:</strong> Windows, macOS, and Linux applications</li>
                        <li><strong>Embedded:</strong> Support for embedded systems and IoT devices</li>
                    </ul>
                    
                    <blockquote>
                        "Flutter 4.0 proves that cross-platform development doesn't mean compromising on performance or user experience."
                    </blockquote>
                    
                    <h2>Modern UI Components</h2>
                    <p>Flutter 4.0 introduces new Material Design 3 components, enhanced animations, and better accessibility support, ensuring applications look and feel native on every platform.</p>
                    
                    <h2>Enterprise Ready</h2>
                    <p>With improved testing frameworks, better CI/CD integration, and enhanced security features, Flutter 4.0 is ready for enterprise-scale applications.</p>
                    
                    <h2>Migration Benefits</h2>
                    <p>Teams upgrading to Flutter 4.0 report significant improvements in development velocity, application performance, and user satisfaction across all supported platforms.</p>
                `
            },
            {
                id: 'serverless-architecture-2025',
                category: 'Cloud Computing',
                title: 'Serverless Architecture: Building Scalable Applications in the Cloud Era',
                excerpt: 'Master serverless computing patterns for building highly scalable and cost-effective applications with modern cloud platforms.',
                author: {
                    name: 'Emily Zhang',
                    title: 'Cloud Solutions Architect at AWS',
                    avatar: 'https://picsum.photos/150/150?random=14'
                },
                date: '2025-12-11',
                readTime: 19,
                difficulty: 'Advanced',
                image: 'https://picsum.photos/800/400?random=5',
                imageCaption: 'Serverless architecture powering modern cloud applications with infinite scalability',
                tags: ['Serverless', 'Cloud Computing', 'AWS Lambda', 'Azure Functions', 'Architecture'],
                content: `
                    <h2>The Serverless Revolution</h2>
                    <p>Serverless architecture abstracts infrastructure management, allowing developers to focus on business logic while achieving automatic scaling and pay-per-use pricing models.</p>
                    
                    <h2>Understanding Serverless Computing</h2>
                    <p>Serverless computing represents a paradigm shift in how we build and deploy applications. Despite the name, servers are still involved, but the cloud provider manages all server provisioning, scaling, and maintenance.</p>
                    
                    <h3>Core Serverless Benefits</h3>
                    <ul>
                        <li><strong>Automatic scaling</strong> based on demand</li>
                        <li><strong>Zero server management</strong> overhead</li>
                        <li><strong>Pay-only-for-execution</strong> pricing model</li>
                        <li><strong>Built-in high availability</strong> and fault tolerance</li>
                        <li><strong>Faster time to market</strong> for applications</li>
                    </ul>
                    
                    <h2>Serverless Architecture Patterns</h2>
                    <p>Successful serverless applications follow proven architectural patterns that maximize the benefits of serverless computing.</p>
                    
                    <h3>1. Function-as-a-Service (FaaS)</h3>
                    <p>FaaS is the core of serverless computing, where individual functions are deployed and executed in response to events. Each function should be stateless, focused on a single responsibility, and designed for quick execution.</p>
                    
                    <h3>2. Event-Driven Architecture</h3>
                    <p>Serverless applications are inherently event-driven, responding to triggers such as HTTP requests, database changes, file uploads, or scheduled events.</p>
                    
                    <h3>3. Microservices Integration</h3>
                    <p>Serverless functions work excellently as microservices, providing loose coupling, independent deployment, and technology diversity.</p>
                    
                    <h2>Implementation Best Practices</h2>
                    <p>Building successful serverless applications requires following established best practices:</p>
                    
                    <h3>Cold Start Optimization</h3>
                    <p>Minimize cold start times through proper function sizing, dependency optimization, and connection pooling strategies.</p>
                    
                    <h3>Security Considerations</h3>
                    <p>Implement proper authentication, authorization, and data encryption. Use least-privilege principles and secure secrets management.</p>
                    
                    <blockquote>
                        "Serverless computing enables teams to build and deploy applications at unprecedented speed while minimizing operational complexity."
                    </blockquote>
                    
                    <h2>Real-World Use Cases</h2>
                    <p>Serverless architecture excels in various scenarios including web APIs, data processing pipelines, IoT backends, and event-driven workflows.</p>
                    
                    <h2>Monitoring and Observability</h2>
                    <p>Effective monitoring is crucial for serverless applications. Implement comprehensive logging, metrics collection, and distributed tracing to maintain visibility into your serverless functions.</p>
                    
                    <h2>Cost Optimization</h2>
                    <p>Optimize serverless costs through right-sizing functions, efficient resource utilization, and strategic use of provisioned concurrency for predictable workloads.</p>
                    
                    <h2>Future of Serverless</h2>
                    <p>The serverless ecosystem continues to evolve with better tooling, improved performance, and expanded platform capabilities, making it an increasingly attractive option for modern application development.</p>
                `
            },
            {
                id: 'quantum-computing-breakthrough',
                category: 'Quantum Computing',
                title: 'Quantum Computing Breakthrough: The Dawn of Practical Quantum Applications',
                excerpt: 'Exploring recent quantum computing achievements and their potential to revolutionize cryptography, drug discovery, and optimization problems.',
                author: {
                    name: 'Dr. Michael Chen',
                    title: 'Quantum Research Scientist at IBM',
                    avatar: 'https://picsum.photos/150/150?random=15'
                },
                date: '2025-12-10',
                readTime: 23,
                difficulty: 'Advanced',
                image: 'https://picsum.photos/800/400?random=6',
                imageCaption: 'Quantum computer demonstrating quantum supremacy in complex computational tasks',
                tags: ['Quantum Computing', 'Physics', 'Technology', 'Cryptography', 'Research'],
                content: `
                    <h2>The Quantum Revolution</h2>
                    <p>Quantum computing represents one of the most significant technological breakthroughs of the 21st century, promising to solve complex problems that are intractable for classical computers.</p>
                    
                    <h2>Understanding Quantum Mechanics in Computing</h2>
                    <p>Quantum computers leverage quantum mechanical phenomena such as superposition, entanglement, and interference to process information in fundamentally different ways than classical computers.</p>
                    
                    <h3>Quantum Bits (Qubits)</h3>
                    <p>Unlike classical bits that exist in either 0 or 1 states, qubits can exist in a superposition of both states simultaneously, enabling parallel computation at an unprecedented scale.</p>
                    
                    <h2>Recent Breakthroughs</h2>
                    <p>Recent achievements in quantum computing have moved the field from theoretical research to practical applications:</p>
                    
                    <h3>Quantum Supremacy Achievements</h3>
                    <ul>
                        <li><strong>Google's Sycamore:</strong> Demonstrated quantum supremacy in 2019</li>
                        <li><strong>IBM's Eagle Processor:</strong> 127-qubit quantum processor</li>
                        <li><strong>IonQ's Trapped Ion Systems:</strong> High-fidelity quantum gates</li>
                        <li><strong>Rigetti's Quantum Cloud:</strong> Accessible quantum computing services</li>
                    </ul>
                    
                    <h2>Practical Applications</h2>
                    <p>Quantum computing is beginning to show practical value in several domains:</p>
                    
                    <h3>1. Cryptography and Security</h3>
                    <p>Quantum computers threaten current cryptographic systems while enabling quantum-safe encryption methods and quantum key distribution.</p>
                    
                    <h3>2. Drug Discovery and Molecular Simulation</h3>
                    <p>Quantum computers can simulate molecular interactions with unprecedented accuracy, accelerating drug discovery and materials science research.</p>
                    
                    <h3>3. Optimization Problems</h3>
                    <p>Complex optimization problems in logistics, finance, and resource allocation can be solved more efficiently using quantum algorithms.</p>
                    
                    <blockquote>
                        "Quantum computing doesn't just offer faster computation; it provides a fundamentally different approach to solving the world's most complex problems."
                    </blockquote>
                    
                    <h2>Challenges and Limitations</h2>
                    <p>Despite remarkable progress, quantum computing faces significant challenges including quantum decoherence, error rates, and the need for extreme operating conditions.</p>
                    
                    <h2>The Road Ahead</h2>
                    <p>The next decade will likely see the emergence of practical quantum advantage in specialized applications, followed by broader adoption as the technology matures.</p>
                    
                    <h2>Preparing for the Quantum Future</h2>
                    <p>Organizations should begin preparing for the quantum era by understanding quantum algorithms, investing in quantum-safe security, and exploring potential quantum applications in their domains.</p>
                `
            }
        ];

        // Store articles in Map for fast lookup
        articles.forEach(article => {
            this.articles.set(article.id, article);
        });

        console.log(`📚 Article database initialized with ${articles.length} articles`);
    }

    getArticle(id) {
        return this.articles.get(id);
    }

    getAllArticles() {
        return Array.from(this.articles.values());
    }

    getArticlesByCategory(category) {
        return Array.from(this.articles.values()).filter(article => 
            article.category.toLowerCase() === category.toLowerCase()
        );
    }

    searchArticles(query) {
        const searchQuery = query.toLowerCase();
        return Array.from(this.articles.values()).filter(article => 
            article.title.toLowerCase().includes(searchQuery) ||
            article.excerpt.toLowerCase().includes(searchQuery) ||
            article.tags.some(tag => tag.toLowerCase().includes(searchQuery))
        );
    }

    getRandomArticles(count = 3) {
        const allArticles = Array.from(this.articles.values());
        const shuffled = allArticles.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }
}

// Initialize global article database
window.ArticleDatabase = new ArticleDatabase();

console.log('📚 Article database system loaded');