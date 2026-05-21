const assert = require('assert');
const ScoreUtils = require('../js/scoring');

const sampleQuestions = [
    {
        multiplier: 1,
        options: [
            { scores: { dominante: 2 } },
            { scores: { competitivo: 3 } }
        ]
    },
    {
        multiplier: 1.5,
        options: [
            { scores: { mediador: 2 } },
            { scores: { conciliador: 4 } }
        ]
    }
];

const sampleUserScores = {
    mediador: 2,
    competitivo: 0,
    evitativo: 1,
    colaborativo: 0,
    conciliador: 0,
    dominante: 2
};

console.log('Running ScoreUtils tests...');

assert.strictEqual(
    ScoreUtils.getTopProfile(sampleUserScores),
    'mediador',
    'Top profile should be mediador when mediador has highest score'
);

assert.strictEqual(
    ScoreUtils.computeTotalMaxPossible(sampleQuestions),
    9,
    'Total max possible score should be calculated correctly'
);

assert.strictEqual(
    ScoreUtils.calculateCri(sampleUserScores, sampleQuestions),
    33,
    'CRI should compute a valid percentage from sample scores'
);

assert.strictEqual(
    ScoreUtils.calculateConsistency({
        p27: 5, p28: 1,
        p29: 2, p30: 4,
        p31: 1, p32: 5,
        p33: 4, p34: 2,
        p35: 3, p36: 3,
        p37: 5, p38: 1
    }),
    100,
    'Consistency should be 100 for perfectly inverse mirrored answers across all pairs'
);

assert.strictEqual(
    ScoreUtils.calculateConsistency({
        p27: 5, p28: 5,
        p29: 1, p30: 1,
        p31: 5, p32: 5,
        p33: 1, p34: 1,
        p35: 5, p36: 5,
        p37: 1, p38: 1
    }),
    0,
    'Consistency should be 0 for maximum contradiction across all pairs'
);

console.log('All ScoreUtils tests passed.');
