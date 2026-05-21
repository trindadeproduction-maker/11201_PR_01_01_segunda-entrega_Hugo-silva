(function(root, factory) {
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = factory();
    } else {
        root.ScoreUtils = factory();
    }
})(typeof self !== 'undefined' ? self : this, function() {
    function getTopProfile(userScores) {
        let topProfile = null;
        let maxScore = -Infinity;
        for (const profile in userScores) {
            if (userScores[profile] > maxScore) {
                maxScore = userScores[profile];
                topProfile = profile;
            }
        }
        return topProfile || 'mediador';
    }

    function computeTotalMaxPossible(questions) {
        let totalMaxPossible = 0;
        questions.forEach(q => {
            let maxOpt = 0;
            q.options.forEach(opt => {
                let optSum = 0;
                if (opt.scores) {
                    for (const p in opt.scores) { optSum += opt.scores[p]; }
                }
                optSum = optSum * (q.multiplier || 1);
                if (optSum > maxOpt) maxOpt = optSum;
            });
            totalMaxPossible += maxOpt;
        });
        return totalMaxPossible;
    }

    function calculateCri(userScores, questions) {
        const positiveCore = (userScores.mediador || 0) + (userScores.colaborativo || 0) + (userScores.dominante || 0) + (userScores.competitivo || 0) + (userScores.conciliador || 0);
        const totalMaxPossible = computeTotalMaxPossible(questions);
        if (totalMaxPossible <= 0) return 0;
        const cri = Math.round(((positiveCore - (userScores.evitativo || 0)) / totalMaxPossible) * 100);
        return Math.max(0, Math.min(100, cri));
    }

    function calculateConsistency(mirrorAnswers) {
        const mirrorPairs = [
            ['p27', 'p28'],
            ['p29', 'p30'],
            ['p31', 'p32'],
            ['p33', 'p34'],
            ['p35', 'p36'],
            ['p37', 'p38']
        ];
        let totalDeviation = 0;
        mirrorPairs.forEach(([a, b]) => {
            const valueA = mirrorAnswers[a] || 0;
            const valueB = mirrorAnswers[b] || 0;
            const inverted = 6 - valueB;
            totalDeviation += Math.abs(valueA - inverted);
        });
        const maxDeviation = mirrorPairs.length * 4;
        if (maxDeviation === 0) return 0;
        const consistency = Math.round(100 - (totalDeviation / maxDeviation) * 100);
        return Math.max(0, Math.min(100, consistency));
    }

    return {
        getTopProfile,
        computeTotalMaxPossible,
        calculateCri,
        calculateConsistency
    };
});