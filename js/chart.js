const DIMENSION_SCHEMA = {
    cooperacion: { order: 1, label: 'Cooperación' },
    colaboracion: { order: 2, label: 'Colaboración' },
    empatia: { order: 3, label: 'Empatía' },
    asertividad: { order: 4, label: 'Asertividad' },
    negociacion: { order: 5, label: 'Negociación' },
    regulacion_emocional: { order: 6, label: 'Regulación Emocional' },
    evitacion: { order: 7, label: 'Evitación' }
};

// Chart builder
class ChartBuilder {
    static dimensionPalette = {
        'Mediación': '#4F46E5',
        'Colaboración': '#10B981',
        'Dominancia': '#F59E0B',
        'Empatía': '#EC4899',
        'Competitividad': '#EF4444',
        'Evitación': '#8B5CF6'
    };

    static layerPalette = {
        user: '#22D3EE',
        dimension: '#8B5CF6',
        population: '#10B981'
    };

    static getDimensionColor(name) {
        return this.dimensionPalette[name] || '#0E5BA8';
    }

    static hexToRgb(hex) {
        const sanitized = hex.replace('#', '');
        const bigint = parseInt(sanitized, 16);
        const r = (bigint >> 16) & 255;
        const g = (bigint >> 8) & 255;
        const b = bigint & 255;
        return { r, g, b };
    }

    static rgbaFromHex(hex, alpha) {
        const { r, g, b } = this.hexToRgb(hex);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    static async getExternalDimensionAverage(labels, testMode = 'essential') {
        const externalPlaceholder = typeof window !== 'undefined'
            ? window.ExternalDimensionAverageDB?.[testMode]
            : null;

        if (externalPlaceholder) {
            return labels.map(label =>
                externalPlaceholder[label] ??
                externalPlaceholder[this.normalizeLabel(label)] ??
                55
            );
        }

        return this.getStaticDimensionAverage(labels, 'dimension', testMode);
    }

    static getStaticDimensionAverage(labels, baselineType = 'population', testMode = 'essential') {
        const tierShift = {
            essential: 0,
            advanced: 4,
            premium: 7
        }[testMode] || 0;

        const maps = {
            population: {
                mediacion: 58,
                cooperacion: 60,
                colaboracion: 62,
                dominancia: 55,
                asertividad: 56,
                empatia: 60,
                competitividad: 57,
                evitacion: 52,
                negociacion: 59,
                regulacion_emocional: 54
            },
            dimension: {
                mediacion: 62,
                cooperacion: 63,
                colaboracion: 66,
                dominancia: 58,
                asertividad: 60,
                empatia: 64,
                competitividad: 59,
                evitacion: 50,
                negociacion: 63,
                regulacion_emocional: 58
            }
        };

        const staticMap = maps[baselineType] || maps.population;

        return labels.map(label => {
            const key = this.normalizeLabel(label);
            return Math.max(0, Math.min(100, (staticMap[key] ?? 55) + tierShift));
        });
    }

    static normalizeLabel(label) {
        return String(label || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '_')
            .replace(/^_|_$/g, '');
    }

    static renderLegend(labels, userValues, dimensionAverageValues, populationAverageValues) {
        const legend = document.getElementById('radarLegend');
        if (!legend) return;

        const average = values => {
            if (!values.length) return 0;
            return Math.round(values.reduce((sum, v) => sum + v, 0) / values.length);
        };

        const items = [
            { label: 'Tu resultado', color: this.layerPalette.user, value: average(userValues) },
            { label: 'Media de tu dimensión', color: this.layerPalette.dimension, value: average(dimensionAverageValues) },
            { label: 'Media general', color: this.layerPalette.population, value: average(populationAverageValues) }
        ];

        legend.innerHTML = items.map(item => `
            <div class="radar-legend-item">
                <span class="legend-key" style="background:${item.color}; box-shadow:0 0 18px ${this.rgbaFromHex(item.color, 0.45)}"></span>
                <span class="legend-name">${item.label}</span>
                <span class="legend-value">${item.value}</span>
            </div>
        `).join('');
    }

    static buildRadarDatasets(labels, userValues, dimensionAverageValues, populationAverageValues) {
        const dataset = (label, data, borderColor, backgroundColor, borderWidth = 2.5, pointRadius = 4) => ({
            label,
            data,
            borderColor,
            backgroundColor,
            borderWidth,
            pointRadius,
            pointHoverRadius: 6,
            pointBackgroundColor: borderColor,
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 2,
            fill: true,
            tension: 0.15
        });

        return [
            dataset('Tu resultado', userValues, this.layerPalette.user, this.rgbaFromHex(this.layerPalette.user, 0.18), 2.8, 5),
            dataset('Media de tu dimensión', dimensionAverageValues, this.layerPalette.dimension, this.rgbaFromHex(this.layerPalette.dimension, 0.12), 2.2, 4),
            dataset('Media general', populationAverageValues, this.layerPalette.population, this.rgbaFromHex(this.layerPalette.population, 0.10), 2, 3.5)
        ];
    }

    static getRadarChartOptions(labels) {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'circle',
                        font: {
                            family: 'Inter, system-ui, sans-serif',
                            size: 13,
                            weight: '600'
                        },
                        color: '#374151',
                        padding: 14,
                        boxWidth: 12,
                        boxHeight: 12
                    }
                },
                tooltip: {
                    enabled: true,
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    titleColor: '#F9FAFB',
                    bodyColor: '#E5E7EB',
                    borderColor: 'rgba(255,255,255,0.15)',
                    borderWidth: 1,
                    padding: 10,
                    displayColors: true,
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                r: {
                    angleLines: {
                        display: true,
                        color: 'rgba(208, 213, 221, 0.6)',
                        lineWidth: 1
                    },
                    grid: {
                        color: 'rgba(208, 213, 221, 0.4)',
                        circular: true
                    },
                    pointLabels: {
                        font: {
                            family: 'Inter, system-ui, sans-serif',
                            size: 12,
                            weight: '600'
                        },
                        color: '#4B5563',
                        padding: 8
                    },
                    ticks: {
                        display: true,
                        stepSize: 20,
                        suggestedMin: 0,
                        suggestedMax: 100,
                        color: '#6B7280',
                        font: { size: 10 }
                    },
                    beginAtZero: true
                }
            }
        };
    }

    static async renderThreeLayerRadar(canvas, results, scoringConfig, testMode = 'essential') {
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const bounds = canvas.parentElement?.getBoundingClientRect();
        canvas.width = Math.max(360, Math.round(bounds?.width || canvas.offsetWidth || 640));
        canvas.height = Math.max(340, Math.round(bounds?.height || canvas.offsetHeight || 400));

        const dimensionLabels = scoringConfig?.dimensions || {
            cooperacion: 'Cooperación',
            evitacion: 'Evitación',
            asertividad: 'Asertividad',
            negociacion: 'Negociación',
            empatia: 'Empatía',
            colaboracion: 'Colaboración',
            regulacion_emocional: 'Regulación Emocional'
        };

        const resultDimensions = results?.dimensions || {};
        const labels = Object.values(dimensionLabels);

        const userValues = Object.keys(dimensionLabels).map(key =>
            resultDimensions[key]?.relativeScore ?? 0
        );

        const dimensionAverageValues = await this.getExternalDimensionAverage(labels, testMode);
        const populationAverageValues = this.getStaticDimensionAverage(labels, 'population', testMode);

        this.renderLegend(labels, userValues, dimensionAverageValues, populationAverageValues);

        if (typeof Chart !== 'undefined') {
            const datasets = this.buildRadarDatasets(
                labels,
                userValues,
                dimensionAverageValues,
                populationAverageValues
            );

            const config = {
                type: 'radar',
                data: { labels, datasets },
                options: this.getRadarChartOptions(labels)
            };

            if (canvas.chartInstance) canvas.chartInstance.destroy();
            canvas.chartInstance = new Chart(ctx, config);
        } else {
            this.customThreeLayerRadar(canvas, labels, userValues, dimensionAverageValues, populationAverageValues);
        }
    }

    static customThreeLayerRadar(canvas, labels, userValues, dimensionAverageValues, populationAverageValues) {
        const ctx = canvas.getContext('2d');
        const sides = labels.length;
        if (sides < 3) return;

        const angle = (Math.PI * 2) / sides;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2 - 10;
        const radius = Math.min(canvas.width, canvas.height) / 2.6;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#F8F9FA';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = 'rgba(208,213,221,0.9)';
        ctx.lineWidth = 1;

        for (let level = 1; level <= 5; level++) {
            const r = (radius / 5) * level;
            ctx.beginPath();

            for (let i = 0; i < sides; i++) {
                const x = centerX + r * Math.cos(angle * i - Math.PI / 2);
                const y = centerY + r * Math.sin(angle * i - Math.PI / 2);

                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            ctx.closePath();
            ctx.stroke();
        }

        ctx.fillStyle = '#4B5563';
        ctx.font = 'bold 12px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < sides; i++) {
            const labelDist = radius + 28;
            const x = centerX + labelDist * Math.cos(angle * i - Math.PI / 2);
            const y = centerY + labelDist * Math.sin(angle * i - Math.PI / 2);
            ctx.fillText(labels[i], x, y);
        }

        const drawLayer = (values, color, alphaFill, lineWidth, pointRadius) => {
            const points = [];
            ctx.beginPath();

            for (let i = 0; i < sides; i++) {
                const normalizedValue = Math.min(values[i] || 0, 100) / 100;
                const x = centerX + (radius * normalizedValue) * Math.cos(angle * i - Math.PI / 2);
                const y = centerY + (radius * normalizedValue) * Math.sin(angle * i - Math.PI / 2);

                points.push({ x, y });

                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            ctx.closePath();

            ctx.fillStyle = this.rgbaFromHex(color, alphaFill);
            ctx.fill();

            ctx.strokeStyle = color;
            ctx.lineWidth = lineWidth;
            ctx.stroke();

            points.forEach(p => {
                ctx.fillStyle = this.rgbaFromHex(color, 0.9);
                ctx.strokeStyle = '#FFFFFF';
                ctx.lineWidth = 2;

                ctx.beginPath();
                ctx.arc(p.x, p.y, pointRadius, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });
        };

        drawLayer(populationAverageValues, this.layerPalette.population, 0.08, 1.8, 3);
        drawLayer(dimensionAverageValues, this.layerPalette.dimension, 0.10, 2.2, 3.5);
        drawLayer(userValues, this.layerPalette.user, 0.18, 2.8, 5);

        this.drawThreeLayerLegend(ctx, canvas);
    }

    static drawThreeLayerLegend(ctx, canvas) {
        const items = [
            { label: 'Tu resultado', color: this.layerPalette.user },
            { label: 'Media de tu dimensión', color: this.layerPalette.dimension },
            { label: 'Media general', color: this.layerPalette.population }
        ];

        let y = 16;
        const x = 16;

        ctx.font = 'bold 12px Inter, system-ui, sans-serif';

        items.forEach(item => {
            ctx.fillStyle = item.color;
            ctx.fillRect(x, y, 14, 14);

            ctx.fillStyle = '#1F2937';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';

            ctx.fillText(item.label, x + 20, y + 13);

            y += 26;
        });
    }

    static radarChart(canvas, profiles, percentiles) {
        const ctx = canvas.getContext('2d');
        const labels = Object.keys(percentiles);
        const data = Object.values(percentiles);
        const baselineValue = 50;

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2 - 10;
        const radius = Math.min(canvas.width, canvas.height) / 2.6;
        const sides = labels.length;
        const angle = (Math.PI * 2) / sides;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#F8F9FA';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = 'rgba(208,213,221,0.9)';
        ctx.lineWidth = 1;

        for (let level = 1; level <= 5; level++) {
            const r = (radius / 5) * level;
            ctx.beginPath();

            for (let i = 0; i < sides; i++) {
                const x = centerX + r * Math.cos(angle * i - Math.PI / 2);
                const y = centerY + r * Math.sin(angle * i - Math.PI / 2);

                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            ctx.closePath();
            ctx.stroke();
        }

        for (let i = 0; i < sides; i++) {
            const label = labels[i];
            const axisColor = this.getDimensionColor(label);
            const value = data[i] / 100;

            ctx.strokeStyle = this.rgbaFromHex(axisColor, 0.28 + 0.42 * value);
            ctx.lineWidth = 2;

            const x = centerX + radius * Math.cos(angle * i - Math.PI / 2);
            const y = centerY + radius * Math.sin(angle * i - Math.PI / 2);

            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(x, y);
            ctx.stroke();
        }

        ctx.beginPath();

        for (let i = 0; i < sides; i++) {
            const value = baselineValue / 100;
            const x = centerX + (radius * value) * Math.cos(angle * i - Math.PI / 2);
            const y = centerY + (radius * value) * Math.sin(angle * i - Math.PI / 2);

            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }

        ctx.closePath();
        ctx.fillStyle = 'rgba(196,211,152,0.24)';
        ctx.strokeStyle = '#c4d398';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();

        const points = [];

        ctx.beginPath();

        for (let i = 0; i < sides; i++) {
            const value = data[i] / 100;
            const x = centerX + (radius * value) * Math.cos(angle * i - Math.PI / 2);
            const y = centerY + (radius * value) * Math.sin(angle * i - Math.PI / 2);

            points.push({ x, y });

            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }

        ctx.closePath();
        ctx.fillStyle = 'rgba(14,91,168,0.18)';
        ctx.strokeStyle = '#0E5BA8';
        ctx.lineWidth = 2.5;
        ctx.fill();
        ctx.stroke();

        for (let i = 0; i < sides; i++) {
            const next = (i + 1) % sides;
            const label = labels[i];
            const color = this.getDimensionColor(label);
            const value = data[i] / 100;

            ctx.strokeStyle = this.rgbaFromHex(color, 0.78);
            ctx.lineWidth = 2.5;

            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[next].x, points[next].y);
            ctx.stroke();

            ctx.fillStyle = this.rgbaFromHex(color, 0.72 + 0.2 * value);
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.5;

            ctx.beginPath();
            ctx.arc(points[i].x, points[i].y, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
    }

    static comparativeRadarChart(canvas, groupedData, options = {}) {
        const ctx = canvas.getContext('2d');
        const maxValue = options.maxValue || 100;
        const seriesColors = options.seriesColors || [
            '#0E5BA8', '#10B981', '#F59E0B', '#EC4899', '#EF4444', '#8B5CF6'
        ];

        const labels = this.extractConsistentLabels(groupedData);
        const sides = labels.length;
        if (sides < 3) return;

        const angle = (Math.PI * 2) / sides;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(canvas.width, canvas.height) / 2.8;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#F8F9FA';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = 'rgba(208,213,221,0.6)';
        ctx.lineWidth = 1;

        for (let level = 1; level <= 5; level++) {
            const r = (radius / 5) * level;
            ctx.beginPath();

            for (let i = 0; i < sides; i++) {
                const x = centerX + r * Math.cos(angle * i - Math.PI / 2);
                const y = centerY + r * Math.sin(angle * i - Math.PI / 2);

                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            ctx.closePath();
            ctx.stroke();
        }

        ctx.fillStyle = '#4B5563';
        ctx.font = 'bold 13px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < sides; i++) {
            const labelDist = radius + 28;
            const x = centerX + labelDist * Math.cos(angle * i - Math.PI / 2);
            const y = centerY + labelDist * Math.sin(angle * i - Math.PI / 2);
            ctx.fillText(labels[i], x, y);
        }

        ctx.strokeStyle = 'rgba(47,45,107,0.15)';
        ctx.lineWidth = 1;

        for (let i = 0; i < sides; i++) {
            const x = centerX + radius * Math.cos(angle * i - Math.PI / 2);
            const y = centerY + radius * Math.sin(angle * i - Math.PI / 2);

            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(x, y);
            ctx.stroke();
        }

        Object.entries(groupedData).forEach((entry, groupIndex) => {
            const [groupName, groupInfo] = entry;
            const values = groupInfo.values || [];
            const color = seriesColors[groupIndex % seriesColors.length];

            const points = [];
            ctx.beginPath();

            for (let i = 0; i < sides; i++) {
                const normalized = Math.min(values[i] || 0, maxValue) / maxValue;
                const x = centerX + (radius * normalized) * Math.cos(angle * i - Math.PI / 2);
                const y = centerY + (radius * normalized) * Math.sin(angle * i - Math.PI / 2);

                points.push({ x, y });

                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            ctx.closePath();
            ctx.fillStyle = this.rgbaFromHex(color, 0.12);
            ctx.fill();

            ctx.strokeStyle = color;
            ctx.lineWidth = 2.5;
            ctx.stroke();

            points.forEach(p => {
                ctx.fillStyle = this.rgbaFromHex(color, 0.9);
                ctx.strokeStyle = '#FFFFFF';
                ctx.lineWidth = 2;

                ctx.beginPath();
                ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });
        });

        this.drawComparativeLegend(ctx, canvas, groupedData, seriesColors);
    }

    static drawComparativeLegend(ctx, canvas, groupedData, colors) {
        const legendX = 16;
        const legendY = 16;
        const itemHeight = 24;

        ctx.font = 'bold 12px Inter, system-ui, sans-serif';

        let yPos = legendY;
        Object.entries(groupedData).forEach((entry, idx) => {
            const [groupName] = entry;
            const color = colors[idx % colors.length];

            ctx.fillStyle = color;
            ctx.fillRect(legendX, yPos, 14, 14);

            ctx.fillStyle = '#1F2937';
            ctx.textAlign = 'left';
            ctx.fillText(groupName, legendX + 20, yPos + 12);

            yPos += itemHeight;
        });
    }

    static extractConsistentLabels(groupedData) {
        const entries = Object.values(groupedData);
        if (!entries.length) return [];
        return entries[0].labels || [];
    }
}

if (typeof window !== 'undefined') {
    window.ChartBuilder = ChartBuilder;
}