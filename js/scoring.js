// Scoring Logic
class Scoring {
    static calculate(answers, questions, scoringRules, profiles) {
        const profileScores = {
            mediador: 0,
            colaborativo: 0,
            conciliador: 0,
            dominante: 0,
            competitivo: 0,
            evitativo: 0
        };

        // Calculate scores
        Object.entries(answers).forEach(([qIndex, answer]) => {
            const q = questions[qIndex];
            if (!q) return;

            const rule = scoringRules[`Q${parseInt(qIndex) + 1}`];
            if (!rule || !rule[answer]) return;

            const profileMap = rule[answer];
            Object.entries(profileMap).forEach(([profile, points]) => {
                if (profileScores.hasOwnProperty(profile)) {
                    profileScores[profile] += points;
                }
            });
        });

        // Normalize
        const normalized = this.normalize(profileScores);

        // Global Index
        const globalIndex = this.calculateGlobalIndex(normalized);

        // Primary Profile
        const primaryProfile = this.getPrimaryProfile(profileScores);
        const secondaryProfile = this.getSecondaryProfile(profileScores, primaryProfile);

        // Classification
        const classification = this.classify(globalIndex);

        // Percentiles (mock)
        const percentiles = this.calculatePercentiles(normalized);

        // Strengths
        const strengths = this.getStrengths(primaryProfile, profiles);

        // Soft Skills
        const softSkills = this.getSoftSkills(primaryProfile, profiles);

        // Interpretation
        const interpretation = profiles[primaryProfile]?.interpretation || '';
        const detailedInterpretation = profiles[primaryProfile]?.detailedInterpretation || '';

        return {
            primaryProfile,
            secondaryProfile,
            globalIndex,
            classification,
            classificationDescription: this.getClassificationDescription(globalIndex),
            profiles: normalized,
            percentiles,
            strengths,
            softSkills,
            interpretation,
            detailedInterpretation,
            consistency: this.validateConsistency(answers, questions)
        };
    }

    static normalize(scores) {
        const maxScore = 100; // Adjust based on actual max possible
        const normalized = {};

        Object.entries(scores).forEach(([profile, score]) => {
            normalized[profile] = Math.min(Math.round((score / maxScore) * 100), 100);
        });

        return normalized;
    }

    static calculateGlobalIndex(normalized) {
        const positive = normalized.mediador + normalized.colaborativo + normalized.conciliador;
        const negative = normalized.evitativo;
        const competitive = (normalized.dominante + normalized.competitivo) / 2;

        const index = (positive + competitive - negative) / 3;
        return Math.round(Math.max(0, Math.min(100, index)));
    }

    static getPrimaryProfile(scores) {
        return Object.keys(scores).reduce((a, b) => 
            scores[a] > scores[b] ? a : b
        );
    }

    static getSecondaryProfile(scores, primary) {
        const filtered = Object.entries(scores)
            .filter(([p]) => p !== primary)
            .sort((a, b) => b[1] - a[1]);

        return filtered.length > 0 ? filtered[0][0] : null;
    }

    static classify(index) {
        if (index >= 81) return 'Dominante/Competitivo';
        if (index >= 61) return 'Mediador Estratégico';
        if (index >= 41) return 'Colaborativo';
        if (index >= 21) return 'Conciliador';
        return 'Muy Evitativo';
    }

    static getClassificationDescription(index) {
        const descriptions = {
            'Dominante/Competitivo': 'Liderazgo decidido, orientado a resultados y confrontación directa',
            'Mediador Estratégico': 'Equilibrio entre objetivos e interpersonal, excelente mediación',
            'Colaborativo': 'Enfoque cooperativo y consenso, sinergia de equipo',
            'Conciliador': 'Prioridad en armonía, empatía y preservación relacional',
            'Muy Evitativo': 'Tendencia a reducir confrontación y tensión'
        };

        const classification = this.classify(index);
        return descriptions[classification] || '';
    }

    static calculatePercentiles(normalized) {
        // Mock percentiles based on normalized scores
        return {
            'Mediación': Math.round(normalized.mediador * 0.9 + 10),
            'Colaboración': Math.round(normalized.colaborativo * 0.95),
            'Dominancia': Math.round(normalized.dominante * 0.85),
            'Empatía': Math.round(normalized.conciliador * 0.92),
            'Competitividad': Math.round(normalized.competitivo * 0.88),
            'Evitación': Math.round((100 - normalized.evitativo) * 0.9)
        };
    }

    static getStrengths(primaryProfile, profiles) {
        const profileData = profiles[primaryProfile] || {};
        return profileData.strengths || [
            { title: 'Adaptabilidad', description: 'Flexibilidad en diferentes contextos interpersonales' },
            { title: 'Comunicación', description: 'Claridad y efectividad en la expresión' },
            { title: 'Inteligencia Emocional', description: 'Comprensión y regulación de emociones' }
        ];
    }

    static getSoftSkills(primaryProfile, profiles) {
        const profileData = profiles[primaryProfile] || {};
        return profileData.softSkills || [
            'Liderazgo',
            'Negociación',
            'Mediación',
            'Empatía',
            'Comunicación',
            'Resolución de conflictos'
        ];
    }

    static validateConsistency(answers, questions) {
        // Check mirror questions for consistency
        const mirrorPairs = [
            [26, 27], [28, 29], [30, 31], [32, 33], [34, 35], [36, 37]
        ];

        let consistencyScore = 100;
        mirrorPairs.forEach(([q1, q2]) => {
            if (answers[q1] && answers[q2]) {
                const diff = Math.abs(answers[q1] - (6 - answers[q2]));
                consistencyScore -= diff * 3;
            }
        });

        return Math.max(0, consistencyScore);
    }
}