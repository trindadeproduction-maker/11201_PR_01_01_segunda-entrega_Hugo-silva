const TestModeManager = {
    mode: null,

    modes: {
        essential: {
            id: "essential",
            label: "Essential",
            requiresAuth: false,
            requiresPremium: false,
            questionCount: 20,
            duration: 10,
            tier: "public",
            sourceFile: "data/questions-essential.json"
        },

        advanced: {
            id: "advanced",
            label: "Advanced",
            requiresAuth: true,
            requiresPremium: false,
            questionCount: 38,
            duration: 15,
            tier: "professional",
            sourceFile: "data/questions-advanced.json"
        },

        premium: {
            id: "premium",
            label: "Premium",
            requiresAuth: true,
            requiresPremium: true,
            questionCount: 80,
            duration: 25,
            tier: "enterprise",
            sourceFile: "data/questions-premium.json"
        }
    },

    /**
     * Set active mode (SYNCED WITH APP STATE)
     */
    setMode(modeKey) {
        const mode = this.modes[modeKey];

        if (!mode) {
            console.warn("[TestModeManager] Invalid mode:", modeKey);
            return null;
        }

        this.mode = mode;

        try {
            localStorage.setItem("testMode", modeKey);
        } catch (e) {
            console.warn("[TestModeManager] localStorage failed");
        }

        return mode;
    },

    /**
     * Get current mode (with fallback)
     */
    getMode() {
        if (this.mode) return this.mode;

        try {
            const saved = localStorage.getItem("testMode");

            if (saved && this.modes[saved]) {
                this.mode = this.modes[saved];
                return this.mode;
            }
        } catch (e) {}

        // fallback default
        this.mode = this.modes.essential;
        return this.mode;
    },

    /**
     * Check access rules
     */
    canAccess(user = {}) {
        const mode = this.getMode();
        if (!mode) return { allowed: false, reason: "NO_MODE" };

        if (mode.requiresAuth && !user.isLoggedIn) {
            return { allowed: false, reason: "AUTH_REQUIRED" };
        }

        if (mode.requiresPremium && !user.isPremium) {
            return { allowed: false, reason: "PREMIUM_REQUIRED" };
        }

        return { allowed: true };
    },

    /**
     * Unified config for app.js + scoring engine
     */
    getConfig() {
        const mode = this.getMode();
        if (!mode) return null;

        return {
            id: mode.id,
            label: mode.label,
            tier: mode.tier,
            questionCount: mode.questionCount,
            duration: mode.duration,
            sourceFile: mode.sourceFile
        };
    },

    /**
     * Filter questions safely
     */
    filterQuestions(questions = []) {
        const mode = this.getMode();
        if (!mode || !Array.isArray(questions)) return [];

        return questions.slice(0, mode.questionCount);
    },

    /**
     * Sync with app.js state (IMPORTANT NEW BRIDGE)
     */
    syncToApp(appInstance) {
        if (!appInstance) return;

        const mode = this.getMode();

        appInstance.state.testMode = mode.id;
        appInstance.state.modeConfig = mode;

        return mode;
    },

    /**
     * Get mode label safely
     */
    getLabel() {
        return this.getMode()?.label || "Essential";
    },

    /**
     * Reset mode
     */
    reset() {
        this.mode = null;

        try {
            localStorage.removeItem("testMode");
        } catch (e) {}
    }
};