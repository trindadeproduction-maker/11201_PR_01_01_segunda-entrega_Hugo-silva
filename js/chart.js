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

        // Draw background
        ctx.fillStyle = '#F8F9FA';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw spider grid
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

        // Draw axes with dimension-specific color intensity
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

        // Draw comparative baseline polygon (generic media)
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

        // Draw profile polygon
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
        ctx.fillStyle = 'rgba(14, 91, 168, 0.18)';
        ctx.strokeStyle = '#0E5BA8';
        ctx.lineWidth = 2.5;
        ctx.fill();
        ctx.stroke();

        // Draw colored polygon edges and value points
        for (let i = 0; i < sides; i++) {
            const nextIndex = (i + 1) % sides;
            const label = labels[i];
            const color = this.getDimensionColor(label);
            const value = data[i] / 100;

            ctx.strokeStyle = this.rgbaFromHex(color, 0.78);
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[nextIndex].x, points[nextIndex].y);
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

    /**
     * Comparative multi-series radar chart for demographic group analysis
     * @param {HTMLCanvasElement} canvas - Target canvas
     * @param {Object} groupedData - { "groupName": { labels, values }, ... }
     * @param {Object} options - { maxValue: 100, seriesColors: [...] }
     */
    static comparativeRadarChart(canvas, groupedData, options = {}) {
        const ctx = canvas.getContext('2d');
        const maxValue = options.maxValue || 100;
        const seriesColors = options.seriesColors || [
            '#0E5BA8', '#10B981', '#F59E0B', '#EC4899', '#EF4444', '#8B5CF6'
        ];

        // Ensure we have consistent labels across all groups
        const labels = this.extractConsistentLabels(groupedData);
        const sides = labels.length;
        if (sides < 3) return; // Radar needs at least 3 axes

        const angle = (Math.PI * 2) / sides;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(canvas.width, canvas.height) / 2.8;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background
        ctx.fillStyle = '#F8F9FA';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw concentric grid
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

        // Draw axis labels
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

        // Draw radial axes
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

        // Draw each group's polygon
        const groupEntries = Object.entries(groupedData);
        groupEntries.forEach((entry, groupIndex) => {
            const [groupName, groupInfo] = entry;
            const values = groupInfo.values || [];
            const color = seriesColors[groupIndex % seriesColors.length];

            // Draw polygon for this group
            const points = [];
            ctx.beginPath();
            for (let i = 0; i < sides; i++) {
                const normalizedValue = Math.min(values[i] || 0, maxValue) / maxValue;
                const x = centerX + (radius * normalizedValue) * Math.cos(angle * i - Math.PI / 2);
                const y = centerY + (radius * normalizedValue) * Math.sin(angle * i - Math.PI / 2);
                points.push({ x, y });
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();

            // Fill polygon
            ctx.fillStyle = this.rgbaFromHex(color, 0.12);
            ctx.fill();

            // Stroke polygon
            ctx.strokeStyle = color;
            ctx.lineWidth = 2.5;
            ctx.stroke();

            // Draw points
            points.forEach(point => {
                ctx.fillStyle = this.rgbaFromHex(color, 0.9);
                ctx.strokeStyle = '#FFFFFF';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });
        });

        // Draw legend
        this.drawComparativeLegend(ctx, canvas, groupData, seriesColors);
    }

    /**
     * Extract consistent labels from grouped data structure
     */
    static extractConsistentLabels(groupedData) {
        const entries = Object.values(groupedData);
        if (entries.length === 0) return [];
        return entries[0].labels || [];
    }

    /**
     * Draw legend for comparative chart
     */
    static drawComparativeLegend(ctx, canvas, groupedData, colors) {
        const legendX = 16;
        const legendY = 16;
        const itemHeight = 24;
        const itemWidth = 200;

        ctx.font = 'bold 12px Inter, system-ui, sans-serif';
        ctx.fillStyle = 'rgba(47,45,107,0.7)';

        let yPos = legendY;
        Object.entries(groupedData).forEach((entry, idx) => {
            const [groupName] = entry;
            const color = colors[idx % colors.length];

            // Color box
            ctx.fillStyle = color;
            ctx.fillRect(legendX, yPos, 14, 14);

            // Text
            ctx.fillStyle = '#1F2937';
            ctx.textAlign = 'left';
            ctx.fillText(groupName, legendX + 20, yPos + 12);

            yPos += itemHeight;
        });
    }
}