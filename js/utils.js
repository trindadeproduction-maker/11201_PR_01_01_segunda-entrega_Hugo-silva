// Utility functions
const Utils = {
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    formatNumber(num) {
        return Math.round(num).toString().padStart(2, '0');
    },

    getColorByProfile(profile) {
        const colors = {
            mediador: '#0E5BA8',
            colaborativo: '#2DB995',
            conciliador: '#F39C12',
            dominante: '#E74C3C',
            competitivo: '#E67E22',
            evitativo: '#95A5A6'
        };
        return colors[profile] || '#0E5BA8';
    },

    getProfileIcon(profile) {
        const icons = {
            mediador: '⚖️',
            colaborativo: '🤝',
            conciliador: '☮️',
            dominante: '👑',
            competitivo: '🏆',
            evitativo: '🕊️'
        };
        return icons[profile] || '●';
    },

    smoothScroll(element) {
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
};