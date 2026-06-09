// Analytics and Demographic Data Management (HARDENED)
class Analytics {
    static STORAGE_KEY = 'conflictSyncResults';
    static DEMOGRAPHICS_KEY = 'conflictSyncDemographics';

    /**
     * Initialize analytics storage
     */
    static init() {
        if (typeof localStorage === 'undefined') return;

        try {
            const existing = localStorage.getItem(this.STORAGE_KEY);
            if (!existing) {
                this.setAll([]);
            }
        } catch (e) {
            console.warn('[Analytics] init failed:', e);
        }
    }

    /**
     * Store a result with demographic metadata
     */
    static storeResult(resultData, demographics = {}) {
        const all = this.getAll();

        const record = {
            id: `result_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
            timestamp: new Date().toISOString(),
            result: resultData,
            demographics: {
                age: demographics.age || 'Unknown',
                gender: demographics.gender || 'Unknown',
                country: demographics.country || 'Unknown',
                customField: demographics.customField || ''
            }
        };

        all.push(record);
        this.setAll(all);
        return record.id;
    }

    /**
     * Retrieve all stored results
     */
    static getAll() {
        if (typeof localStorage === 'undefined') return [];

        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            if (!data) return [];
            const parsed = JSON.parse(data);
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            console.warn('[Analytics] getAll failed:', e);
            return [];
        }
    }

    /**
     * Persist all results to storage
     */
    static setAll(data) {
        if (typeof localStorage === 'undefined') return;

        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.warn('[Analytics] setAll failed:', e);
        }
    }

    /**
     * Group results by a specific demographic field
     */
    static groupByDemographic(field = 'country') {
        const all = this.getAll();
        const grouped = {};

        all.forEach(record => {
            const groupKey = record?.demographics?.[field] || 'Unknown';
            if (!grouped[groupKey]) grouped[groupKey] = [];
            grouped[groupKey].push(record);
        });

        return grouped;
    }

    /**
     * Calculate aggregate percentiles for a group of results
     */
    static aggregatePercentiles(records) {
        if (!records || records.length === 0) {
            return this.getDefaultPercentiles();
        }

        const dimensions = ['Mediación', 'Colaboración', 'Dominancia', 'Empatía', 'Competitividad', 'Evitación'];
        const aggregated = {};

        dimensions.forEach(dim => {
            const values = records
                .map(r => {
                    if (r.result?.percentiles?.[dim] !== undefined) {
                        return r.result.percentiles[dim];
                    }

                    const key = this.getDimensionKey(dim);
                    return r.result?.dimensions?.[key]?.relativeScore ?? 0;
                })
                .filter(v => typeof v === 'number' && !Number.isNaN(v));

            aggregated[dim] = values.length
                ? Math.round(values.reduce((a, b) => a + b, 0) / values.length)
                : 50;
        });

        return aggregated;
    }

    static getDefaultPercentiles() {
        return {
            'Mediación': 50,
            'Colaboración': 50,
            'Dominancia': 50,
            'Empatía': 50,
            'Competitividad': 50,
            'Evitación': 50
        };
    }

    static getDimensionKey(label) {
        const map = {
            'Mediación': 'negociacion',
            'Colaboración': 'colaboracion',
            'Dominancia': 'asertividad',
            'Empatía': 'empatia',
            'Competitividad': 'competitividad',
            'Evitación': 'evitacion'
        };

        return map[label] || null;
    }

    /**
     * Prepare comparative data for multi-group radar chart
     */
    static prepareComparativeData(demographicField = 'country') {
        const grouped = this.groupByDemographic(demographicField);
        const comparative = {};

        const dimensions = ['Mediación', 'Colaboración', 'Dominancia', 'Empatía', 'Competitividad', 'Evitación'];

        Object.entries(grouped).forEach(([groupKey, records]) => {
            const aggregated = this.aggregatePercentiles(records);

            comparative[groupKey] = {
                labels: dimensions,
                values: dimensions.map(d => aggregated[d] ?? 0),
                count: records.length,
                aggregated
            };
        });

        return comparative;
    }

    /**
     * Summary stats
     */
    static getSummaryStats() {
        const all = this.getAll();

        return {
            totalResults: all.length,
            byCountry: Object.keys(this.groupByDemographic('country')).length,
            byGender: Object.keys(this.groupByDemographic('gender')).length,
            byAge: Object.keys(this.groupByDemographic('age')).length,
            countries: Object.keys(this.groupByDemographic('country')),
            genders: Object.keys(this.groupByDemographic('gender')),
            ages: Object.keys(this.groupByDemographic('age'))
        };
    }

    /**
     * Export JSON
     */
    static exportAsJSON() {
        if (typeof document === 'undefined') return;

        const all = this.getAll();
        const blob = new Blob([JSON.stringify(all, null, 2)], { type: 'application/json' });

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = `conflictSync-analytics-${new Date().toISOString().split('T')[0]}.json`;
        link.click();

        URL.revokeObjectURL(url);
    }

    /**
     * Export CSV comparative
     */
    static exportComparativeAsCSV(demographicField = 'country') {
        if (typeof document === 'undefined') return;

        const comparative = this.prepareComparativeData(demographicField);
        const dimensions = ['Mediación', 'Colaboración', 'Dominancia', 'Empatía', 'Competitividad', 'Evitación'];

        const escape = (val) => {
            const str = String(val ?? '');
            if (str.includes(',') || str.includes('"') || str.includes('\n')) {
                return `"${str.replace(/"/g, '""')}"`;
            }
            return str;
        };

        let csv = `Grupo,Muestra,${dimensions.join(',')}\n`;

        Object.entries(comparative).forEach(([groupKey, data]) => {
            const row = [
                escape(groupKey),
                data.count,
                ...data.values.map(v => escape(v))
            ];
            csv += row.join(',') + '\n';
        });

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = `conflictSync-comparative-${demographicField}-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();

        URL.revokeObjectURL(url);
    }

    /**
     * Clear all stored results
     */
    static clearAll() {
        if (typeof localStorage === 'undefined') return false;

        const canConfirm = typeof window !== 'undefined' && typeof window.confirm === 'function';

        if (canConfirm) {
            const ok = window.confirm('¿Estás seguro de que deseas borrar todos los resultados almacenados?');
            if (!ok) return false;
        }

        try {
            localStorage.removeItem(this.STORAGE_KEY);
            this.init();
            return true;
        } catch (e) {
            console.warn('[Analytics] clearAll failed:', e);
            return false;
        }
    }
}

// Initialize on load
if (typeof window !== 'undefined') {
    Analytics.init();
    window.Analytics = Analytics;
}