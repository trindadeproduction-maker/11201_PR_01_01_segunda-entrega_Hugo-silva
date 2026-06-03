// Analytics and Demographic Data Management
class Analytics {
    static STORAGE_KEY = 'conflictSyncResults';
    static DEMOGRAPHICS_KEY = 'conflictSyncDemographics';

    /**
     * Initialize analytics storage (localStorage or in-memory)
     */
    static init() {
        if (!this.getAll()) {
            this.setAll([]);
        }
    }

    /**
     * Store a result with demographic metadata
     */
    static storeResult(resultData, demographics) {
        const all = this.getAll();
        const record = {
            id: `result_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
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
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.warn('Could not retrieve analytics data:', e);
            return [];
        }
    }

    /**
     * Persist all results to storage
     */
    static setAll(data) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.warn('Could not persist analytics data:', e);
        }
    }

    /**
     * Group results by a specific demographic field
     * @param {string} field - 'age', 'gender', or 'country'
     * @returns {Object} - { groupValue: [...results], ... }
     */
    static groupByDemographic(field = 'country') {
        const all = this.getAll();
        const grouped = {};

        all.forEach(record => {
            const groupKey = record.demographics[field] || 'Unknown';
            if (!grouped[groupKey]) {
                grouped[groupKey] = [];
            }
            grouped[groupKey].push(record);
        });

        return grouped;
    }

    /**
     * Calculate aggregate percentiles for a group of results
     * @param {Array} records - Array of result records
     * @returns {Object} - { "Mediación": 75, "Colaboración": 68, ... }
     */
    static aggregatePercentiles(records) {
        if (!records || records.length === 0) {
            return this.getDefaultPercentiles();
        }

        const dimensions = ['Mediación', 'Colaboración', 'Dominancia', 'Empatía', 'Competitividad', 'Evitación'];
        const aggregated = {};

        dimensions.forEach(dim => {
            const values = records
                .map(r => r.result.percentiles ? r.result.percentiles[dim] : 0)
                .filter(v => typeof v === 'number');

            if (values.length > 0) {
                aggregated[dim] = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
            } else {
                aggregated[dim] = 50; // default midpoint
            }
        });

        return aggregated;
    }

    /**
     * Get default percentile structure
     */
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

    /**
     * Prepare comparative data for multi-group radar chart
     * @param {string} demographicField - 'age', 'gender', 'country'
     * @returns {Object} - { groupName: { labels: [...], values: [...] }, ... }
     */
    static prepareComparativeData(demographicField = 'country') {
        const grouped = this.groupByDemographic(demographicField);
        const comparative = {};
        const dimensions = ['Mediación', 'Colaboración', 'Dominancia', 'Empatía', 'Competitividad', 'Evitación'];

        Object.entries(grouped).forEach(([groupKey, records]) => {
            const aggregated = this.aggregatePercentiles(records);
            comparative[groupKey] = {
                labels: dimensions,
                values: dimensions.map(d => aggregated[d]),
                count: records.length,
                aggregated
            };
        });

        return comparative;
    }

    /**
     * Get statistics summary for all results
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
     * Export all results as JSON
     */
    static exportAsJSON() {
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
     * Export comparative analysis as CSV
     * @param {string} demographicField - 'country', 'gender', 'age'
     */
    static exportComparativeAsCSV(demographicField = 'country') {
        const comparative = this.prepareComparativeData(demographicField);
        const dimensions = ['Mediación', 'Colaboración', 'Dominancia', 'Empatía', 'Competitividad', 'Evitación'];

        let csv = `Grupo,Muestra,${dimensions.join(',')}\n`;

        Object.entries(comparative).forEach(([groupKey, data]) => {
            const row = [
                groupKey,
                data.count,
                ...data.values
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
     * Clear all stored results (admin function)
     */
    static clearAll() {
        if (confirm('¿Estás seguro de que deseas borrar todos los resultados almacenados?')) {
            localStorage.removeItem(this.STORAGE_KEY);
            this.init();
            return true;
        }
        return false;
    }
}

// Initialize on load
Analytics.init();
