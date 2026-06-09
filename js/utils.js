// =========================================================
// Utility functions
// =========================================================

const Utils = {
    debounce(func, wait = 300) {
        let timeout;

        return function executedFunction(...args) {
            const context = this;

            clearTimeout(timeout);

            timeout = setTimeout(() => {
                func.apply(context, args);
            }, wait);
        };
    },

    formatNumber(num) {
        return String(Math.round(Number(num) || 0)).padStart(2, '0');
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
        if (!element) return;

        element.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    },

    // =========================================================
    // TEST MODE HELPERS
    // =========================================================

    /**
     * Returns first N questions according to selected mode
     */
    sliceQuestions(questions, count) {
        if (!Array.isArray(questions)) return [];

        const safeCount = Math.max(0, Number(count) || 0);

        return questions.slice(0, safeCount);
    },

    /**
     * Format duration in minutes
     */
    formatDuration(minutes) {
        const value = Number(minutes);

        if (!value || value <= 0) return '';

        if (value < 60) {
            return `${value} min`;
        }

        const h = Math.floor(value / 60);
        const m = value % 60;

        return m > 0 ? `${h}h ${m}m` : `${h}h`;
    },

    /**
     * Safe deep property access
     * Example:
     * safeGet(obj, 'a.b.c', null)
     */
    safeGet(obj, path, fallback = null) {
        if (!obj || !path) return fallback;

        try {
            const value = path
                .split('.')
                .reduce((acc, part) => acc?.[part], obj);

            return value ?? fallback;
        } catch {
            return fallback;
        }
    },

    /**
     * Fisher-Yates shuffle
     * Better statistical distribution than sort(Math.random())
     */
    shuffle(array) {
        if (!Array.isArray(array)) return [];

        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }
};

// =========================================================
// Global exposure
// =========================================================

if (typeof window !== 'undefined') {
    window.Utils = Utils;
}