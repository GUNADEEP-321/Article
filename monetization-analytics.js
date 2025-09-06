// Analytics Dashboard for Monetization Tracking
class MonetizationAnalytics {
    constructor() {
        this.data = {
            revenue: {
                subscriptions: 0,
                affiliateCommissions: 0,
                donations: 0,
                adRevenue: 0,
                total: 0
            },
            metrics: {
                totalUsers: 0,
                premiumUsers: 0,
                conversionRate: 0,
                avgSessionTime: 0,
                articlesPerSession: 0,
                emailSubscribers: 0
            },
            events: [],
            goals: {
                monthlyRevenue: 1000,
                premiumConversions: 50,
                emailSignups: 200,
                affiliateClicks: 100
            }
        };
        this.loadData();
    }

    // Load data from localStorage
    loadData() {
        const savedData = localStorage.getItem('monetizationAnalytics');
        if (savedData) {
            this.data = { ...this.data, ...JSON.parse(savedData) };
        }
        this.updateMetrics();
    }

    // Save data to localStorage
    saveData() {
        localStorage.setItem('monetizationAnalytics', JSON.stringify(this.data));
    }

    // Track revenue events
    trackRevenue(type, amount, metadata = {}) {
        this.data.revenue[type] += amount;
        this.data.revenue.total += amount;
        
        this.trackEvent('revenue', {
            type,
            amount,
            timestamp: new Date().toISOString(),
            ...metadata
        });
        
        this.saveData();
    }

    // Track user actions
    trackEvent(category, data) {
        const event = {
            id: Date.now() + Math.random(),
            category,
            timestamp: new Date().toISOString(),
            ...data
        };
        
        this.data.events.push(event);
        
        // Keep only last 1000 events
        if (this.data.events.length > 1000) {
            this.data.events = this.data.events.slice(-1000);
        }
        
        this.saveData();
    }

    // Update calculated metrics
    updateMetrics() {
        const users = this.getUniqueUsers();
        const premiumUsers = this.getPremiumUsers();
        
        this.data.metrics.totalUsers = users.length;
        this.data.metrics.premiumUsers = premiumUsers.length;
        this.data.metrics.conversionRate = users.length > 0 ? 
            (premiumUsers.length / users.length) * 100 : 0;
        this.data.metrics.emailSubscribers = this.getEmailSubscribers().length;
    }

    // Get unique users (simplified - in real app would use proper user tracking)
    getUniqueUsers() {
        return this.data.events
            .filter(e => e.category === 'user_action')
            .map(e => e.userId || 'anonymous')
            .filter((value, index, self) => self.indexOf(value) === index);
    }

    // Get premium users
    getPremiumUsers() {
        return this.data.events
            .filter(e => e.category === 'subscription' && e.type === 'upgraded')
            .map(e => e.userId || 'anonymous');
    }

    // Get email subscribers
    getEmailSubscribers() {
        return this.data.events
            .filter(e => e.category === 'email' && e.type === 'subscribed')
            .map(e => e.email);
    }

    // Generate revenue report
    generateRevenueReport(period = 'month') {
        const now = new Date();
        const startDate = new Date();
        
        switch (period) {
            case 'week':
                startDate.setDate(now.getDate() - 7);
                break;
            case 'month':
                startDate.setMonth(now.getMonth() - 1);
                break;
            case 'year':
                startDate.setFullYear(now.getFullYear() - 1);
                break;
        }

        const revenueEvents = this.data.events
            .filter(e => e.category === 'revenue' && new Date(e.timestamp) >= startDate)
            .reduce((acc, event) => {
                acc[event.type] = (acc[event.type] || 0) + event.amount;
                acc.total = (acc.total || 0) + event.amount;
                return acc;
            }, {});

        return {
            period,
            startDate: startDate.toISOString(),
            endDate: now.toISOString(),
            revenue: revenueEvents,
            events: this.data.events.filter(e => 
                e.category === 'revenue' && new Date(e.timestamp) >= startDate
            )
        };
    }

    // Generate engagement report
    generateEngagementReport() {
        const readingEvents = this.data.events.filter(e => e.category === 'reading');
        const avgReadingTime = readingEvents.reduce((acc, e) => acc + (e.duration || 0), 0) / readingEvents.length || 0;
        
        const sessionEvents = this.data.events.filter(e => e.category === 'session');
        const avgSessionTime = sessionEvents.reduce((acc, e) => acc + (e.duration || 0), 0) / sessionEvents.length || 0;

        return {
            totalArticlesRead: readingEvents.length,
            avgReadingTime: Math.round(avgReadingTime / 1000), // Convert to seconds
            avgSessionTime: Math.round(avgSessionTime / 1000),
            bounceRate: this.calculateBounceRate(),
            topArticles: this.getTopArticles()
        };
    }

    // Calculate bounce rate (simplified)
    calculateBounceRate() {
        const sessions = this.data.events.filter(e => e.category === 'session');
        const shortSessions = sessions.filter(e => (e.duration || 0) < 30000); // Less than 30 seconds
        return sessions.length > 0 ? (shortSessions.length / sessions.length) * 100 : 0;
    }

    // Get top performing articles
    getTopArticles() {
        const articleViews = this.data.events
            .filter(e => e.category === 'reading')
            .reduce((acc, e) => {
                const articleId = e.articleId || 'unknown';
                acc[articleId] = (acc[articleId] || 0) + 1;
                return acc;
            }, {});

        return Object.entries(articleViews)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 10)
            .map(([articleId, views]) => ({ articleId, views }));
    }

    // Generate conversion funnel report
    generateConversionReport() {
        const totalVisitors = this.getUniqueUsers().length;
        const emailSignups = this.getEmailSubscribers().length;
        const premiumUpgrades = this.getPremiumUsers().length;
        
        return {
            totalVisitors,
            emailSignups,
            premiumUpgrades,
            emailConversionRate: totalVisitors > 0 ? (emailSignups / totalVisitors) * 100 : 0,
            premiumConversionRate: emailSignups > 0 ? (premiumUpgrades / emailSignups) * 100 : 0,
            overallConversionRate: totalVisitors > 0 ? (premiumUpgrades / totalVisitors) * 100 : 0
        };
    }

    // Get dashboard data
    getDashboardData() {
        return {
            revenue: this.data.revenue,
            metrics: this.data.metrics,
            goals: this.data.goals,
            revenueReport: this.generateRevenueReport(),
            engagementReport: this.generateEngagementReport(),
            conversionReport: this.generateConversionReport()
        };
    }

    // Export data for external analysis
    exportData() {
        return {
            ...this.data,
            exportDate: new Date().toISOString(),
            reports: {
                revenue: this.generateRevenueReport(),
                engagement: this.generateEngagementReport(),
                conversion: this.generateConversionReport()
            }
        };
    }

    // Reset all data (for testing)
    resetData() {
        this.data = {
            revenue: {
                subscriptions: 0,
                affiliateCommissions: 0,
                donations: 0,
                adRevenue: 0,
                total: 0
            },
            metrics: {
                totalUsers: 0,
                premiumUsers: 0,
                conversionRate: 0,
                avgSessionTime: 0,
                articlesPerSession: 0,
                emailSubscribers: 0
            },
            events: [],
            goals: {
                monthlyRevenue: 1000,
                premiumConversions: 50,
                emailSignups: 200,
                affiliateClicks: 100
            }
        };
        this.saveData();
    }
}

// Create global analytics instance
window.monetizationAnalytics = new MonetizationAnalytics();

// Analytics tracking functions that can be called from other scripts
window.trackRevenue = (type, amount, metadata) => {
    window.monetizationAnalytics.trackRevenue(type, amount, metadata);
};

window.trackEvent = (category, data) => {
    window.monetizationAnalytics.trackEvent(category, data);
};

window.getAnalyticsDashboard = () => {
    return window.monetizationAnalytics.getDashboardData();
};

// Auto-track page views
document.addEventListener('DOMContentLoaded', () => {
    window.trackEvent('page_view', {
        page: window.location.pathname,
        timestamp: new Date().toISOString()
    });
});

// Track reading time
let readingStartTime = Date.now();
let isReading = true;

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        if (isReading) {
            window.trackEvent('reading', {
                duration: Date.now() - readingStartTime,
                articleId: new URLSearchParams(window.location.search).get('id')
            });
            isReading = false;
        }
    } else {
        readingStartTime = Date.now();
        isReading = true;
    }
});

window.addEventListener('beforeunload', () => {
    if (isReading) {
        window.trackEvent('reading', {
            duration: Date.now() - readingStartTime,
            articleId: new URLSearchParams(window.location.search).get('id')
        });
    }
});

console.log('Monetization Analytics initialized. Use getAnalyticsDashboard() to view data.');