// ConflictSync Nexus 2026 - Modular Variable Scoring Engine (HARDENED)

const ScoringEngine = {
  calculateScores(answers = [], questions = [], config = {}) {
    if (!Array.isArray(questions) || questions.length === 0) {
      console.error('[ScoringEngine] Empty question dataset');
      return this.getFallbackPayload();
    }

    const baseDimensions =
      config.dimensions && Object.keys(config.dimensions).length
        ? config.dimensions
        : this.extractDimensionsFromQuestions(questions);

    const dimensionTotals = {};
    const dimensionMaxPossible = {};
    const dimensionMinPossible = {};

    Object.keys(baseDimensions).forEach(dim => {
      dimensionTotals[dim] = 0;
      dimensionMaxPossible[dim] = 0;
      dimensionMinPossible[dim] = 0;
    });

    let answeredCount = 0;

    questions.forEach((q, index) => {
      const answer = answers[index];
      if (answer === undefined || answer === null || answer === '') return;

      const dimension = q.dimension || q.category;
      if (!dimension) return;

      if (dimensionTotals[dimension] === undefined) {
        dimensionTotals[dimension] = 0;
        dimensionMaxPossible[dimension] = 0;
        dimensionMinPossible[dimension] = 0;
      }

      const type = this.normalizeQuestionType(q.type);

      if (type === 'scale') {
        const value = Number(answer);
        if (!Number.isFinite(value)) return;

        answeredCount++;
        dimensionTotals[dimension] += value;
        dimensionMinPossible[dimension] += 1;
        dimensionMaxPossible[dimension] += 5;
      }

      if (type === 'multiple' || type === 'scenario') {
        const weightMap = q.weights || {};
        const score = weightMap[answer] ?? 0;

        answeredCount++;
        dimensionTotals[dimension] += score;

        const options = Array.isArray(q.options)
          ? q.options
          : Object.keys(q.options || {});

        const weights = options.map(opt => weightMap[opt] ?? 0);

        dimensionMinPossible[dimension] += weights.length
          ? Math.min(...weights)
          : 0;

        dimensionMaxPossible[dimension] += weights.length
          ? Math.max(...weights)
          : 0;
      }
    });

    const computedDimensions = {};
    let globalSum = 0;
    let dimCount = 0;

    Object.keys(dimensionTotals).forEach(dim => {
      const raw = dimensionTotals[dim];
      const max = dimensionMaxPossible[dim];
      const min = dimensionMinPossible[dim];

      let relative = 50;

      if (max > min) {
        relative = ((raw - min) / (max - min)) * 100;
      }

      relative = Math.max(0, Math.min(100, Math.round(relative)));

      computedDimensions[dim] = {
        rawScore: raw,
        maxPossible: max,
        minPossible: min,
        relativeScore: relative
      };

      globalSum += relative;
      dimCount++;
    });

    const globalIndex = dimCount
      ? Math.round(globalSum / dimCount)
      : 0;

    const canonicalDimensions = Object.keys(DIMENSION_SCHEMA)
      .sort((a, b) => DIMENSION_SCHEMA[a].order - DIMENSION_SCHEMA[b].order)
      .map(key => ({
        key,
        label: DIMENSION_SCHEMA[key].label,
        ...(computedDimensions[key] || {
          rawScore: 0,
          maxPossible: 0,
          minPossible: 0,
          relativeScore: 0
        })
      }));

    const profile = this.determineProfileAffinity(
      computedDimensions,
      config.profiles || {}
    );

    return {
      testTierMode: this.inferTier(questions.length),
      questionsServed: questions.length,
      questionsAnswered: answeredCount,
      globalIndex,
      dimensions: computedDimensions,
      canonicalDimensions,
      primaryProfile: profile,
      timestamp: Date.now()
    };
  },

  // -----------------------------
  // ⏱ RESPONSE SPEED ANALYTICS
  // -----------------------------
  evaluateResponseSpeed(startTime, endTime = Date.now(), config = {}) {
    if (!startTime || typeof startTime !== 'number') {
      return {
        isTooFast: false,
        elapsedMs: 0,
        minRequiredMs: 2000,
        severity: 'none'
      };
    }

    const elapsedMs = endTime - startTime;
    const minRequiredMs = 2000;
    const mode = config.mode || 'advanced';

    const isTooFast = elapsedMs < minRequiredMs;

    if (mode === 'essential') {
      return {
        isTooFast,
        elapsedMs,
        minRequiredMs,
        severity: isTooFast ? 'warning' : 'none'
      };
    }

    return {
      isTooFast,
      elapsedMs,
      minRequiredMs,
      severity: isTooFast ? 'violation' : 'none'
    };
  },

  normalizeQuestionType(type) {
    if (!type) return 'scale';
    const t = String(type).toLowerCase();

    if (t.includes('scale')) return 'scale';
    if (t.includes('scenario')) return 'scenario';
    if (t.includes('multiple') || t.includes('choice')) return 'multiple';

    return t;
  },

  extractDimensionsFromQuestions(questions) {
    const dims = {};
    questions.forEach(q => {
      const d = q.dimension || q.category;
      if (d) dims[d] = true;
    });
    return dims;
  },

  inferTier(length) {
    if (length <= 20) return 'essential';
    if (length <= 40) return 'advanced';
    return 'premium';
  },

  determineProfileAffinity(computedDimensions, availableProfiles) {
    const profiles = availableProfiles || {};
    const keys = Object.keys(profiles);

    if (!keys.length) {
      return {
        id: 'generic',
        name: 'Perfil Balanceado',
        description: 'Enfoque adaptativo genérico.',
        affinityScore: 50
      };
    }

    const dimensionProfileMap = {
      cooperacion: 'conciliador',
      colaboracion: 'colaborativo',
      negociacion: 'mediador',
      empatia: 'conciliador',
      asertividad: 'dominante',
      regulacion_emocional: 'mediador',
      evitacion: 'evitativo',
      competitividad: 'competitivo',
      dominancia: 'dominante'
    };

    const hasBenchmarks = keys.some(k => profiles[k]?.benchmarks);

    if (!hasBenchmarks) {
      const entries = Object.entries(computedDimensions || {});
      const strongest = entries.sort((a, b) => b[1].relativeScore - a[1].relativeScore)[0];
      const profileKey = dimensionProfileMap[strongest?.[0]] || keys[0];
      const profile = profiles[profileKey] || profiles[keys[0]];

      return {
        id: profileKey,
        name: profile.name || this.formatProfileName(profileKey),
        interpretation: profile.interpretation || '',
        description: profile.detailedInterpretation || profile.description || '',
        affinityScore: strongest ? strongest[1].relativeScore : 50,
        strengths: profile.strengths || [],
        softSkills: profile.softSkills || [],
        benchmarks: {}
      };
    }

    let best = null;
    let bestScore = -1;

    keys.forEach(key => {
      const profile = profiles[key];
      if (!profile?.benchmarks) return;

      let sum = 0;
      let count = 0;

      Object.keys(profile.benchmarks).forEach(dim => {
        if (!computedDimensions[dim]) return;

        const actual = computedDimensions[dim].relativeScore;
        const target = profile.benchmarks[dim];

        sum += 100 - Math.abs(actual - target);
        count++;
      });

      const score = count ? sum / count : 0;

      if (score > bestScore) {
        bestScore = score;
        best = { key, profile };
      }
    });

    const fallback = best?.profile || Object.values(profiles)[0];

    return {
      id: best?.key || fallback.id,
      name: fallback.name || this.formatProfileName(best?.key || fallback.id),
      interpretation: fallback.interpretation || '',
      description: fallback.detailedInterpretation || fallback.description || '',
      affinityScore: Math.round(bestScore > 0 ? bestScore : 0),
      strengths: fallback.strengths || [],
      softSkills: fallback.softSkills || [],
      benchmarks: fallback.benchmarks || {}
    };
  },

  formatProfileName(key = 'perfil') {
    return String(key)
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
  },

  getFallbackPayload() {
    return {
      testTierMode: 'unknown',
      questionsServed: 0,
      questionsAnswered: 0,
      globalIndex: 0,
      dimensions: {},
      primaryProfile: {
        id: 'error',
        name: 'Data Unloaded',
        description: 'No se pudo procesar la matriz analítica.',
        affinityScore: 0
      },
      timestamp: Date.now()
    };
  }
};

if (typeof window !== 'undefined') {
  window.ScoringEngine = ScoringEngine;
}