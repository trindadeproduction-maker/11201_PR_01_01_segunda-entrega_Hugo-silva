/**
 * ConflictSync Nexus 2026 - Main Application Controller
 * Updated for HTML v2026 screens + fixed routing + corrected DOM bindings
 */
class ConflictSyncApp {
    constructor() {
        this.state = {
            currentScreen: 'landing',
            currentQuestionIndex: 0,
            answers: {},
            timingsMs: {},
            questionStartTs: null,
            rapidBlocked: {},
            demographics: {},
            results: null,
            questions: [],
            scoringConfig: {},
            profilesConfig: {},
            testMode: 'essential',
            isAuthenticated: false,
            isPremium: false,
            resultStored: false,
            resizeHandler: null
        };

        this.modeConfig = {
            essential: {
                id: 'essential',
                label: 'Essential',
                questionCount: 20,
                sourceFile: 'data/questions-essential.json',
                requiresAuth: false,
                requiresPremium: false
            },
            advanced: {
                id: 'advanced',
                label: 'Advanced',
                questionCount: 38,
                sourceFile: 'data/questions-advanced.json',
                requiresAuth: true,
                requiresPremium: false
            },
            premium: {
                id: 'premium',
                label: 'Premium',
                questionCount: 80,
                sourceFile: 'data/questions-premium.json',
                requiresAuth: true,
                requiresPremium: true
            }
        };

        window.__onSkipTest = () => this.skipTestDevMode();
        this.__enableSkipShortcut = true;

        window.addEventListener('keydown', (e) => {
            if (!this.__enableSkipShortcut) return;
            if (this.state.currentScreen !== 'test') return;

            const isShortcut = e.ctrlKey && e.shiftKey && e.code === 'KeyS';

            if (isShortcut) {
                e.preventDefault();
                this.skipTestDevMode();
            }
        });

        this.init();
    }

    get appRoot() {
        return document.getElementById('app');
    }

    get activeMode() {
        return this.modeConfig[this.state.testMode] || this.modeConfig.essential;
    }

    async init() {
        await this.loadAppConfigurations();
        this.setupEventListeners();
        this.syncScreenFromHash();
        window.addEventListener('hashchange', () => this.syncScreenFromHash());
    }

    syncScreenFromHash() {
        const hash = (window.location.hash || '#landing').replace('#', '');
        const validScreens = [
            'landing',
            'welcome',
            'conflictsync',
            'intro',
            'benefits',
            'test-selector',
            'test',
            'results',
            'comparative'
        ];

        const screen = validScreens.includes(hash) ? hash : 'landing';
        this.goScreen(screen);
    }

    async loadAppConfigurations() {
        try {
            const [scoringRes, profilesRes] = await Promise.all([
                fetch('data/scoring.json').then(r => (r.ok ? r.json() : {})),
                fetch('data/profiles.json').then(r => (r.ok ? r.json() : {}))
            ]);

            this.state.scoringConfig = scoringRes || {};
            this.state.profilesConfig = profilesRes || {};
        } catch (e) {
            this.state.scoringConfig = {};
            this.state.profilesConfig = {};
        }
    }

    setupEventListeners() {
        const root = this.appRoot;
        if (!root) return;

        root.addEventListener('click', (e) => this.handleRootClick(e));
        root.addEventListener('change', (e) => this.handleRootChange(e));

        document.addEventListener('click', (e) => {
            if (!e.target.closest('#modalOverlay')) return;
            this.handleRootClick(e);
        });
    }

    handleRootClick(event) {
        const actionEl = event.target.closest('[data-action]');
        if (actionEl) {
            event.preventDefault();
            this.handleAction(actionEl.dataset.action, event);
            return;
        }

        const scaleButton = event.target.closest('button.scale-button');
        if (scaleButton) {
            this.selectScaleAnswer(scaleButton);
        }

        const optionLabel = event.target.closest('label.option');
        if (optionLabel) {
            this.selectMultipleChoiceAnswer(optionLabel);
        }
    }

    handleRootChange(event) {
        if (event.target.matches('input[name="question"]')) {
            this.handleAnswer(event.target.value);
        }
    }

    handleAction(action, event) {
        event?.preventDefault();

        const actions = {
            'go-landing': () => this.goScreen('landing'),
            'go-intro': () => this.goScreen('intro'),
            'go-benefits': () => this.goScreen('benefits'),
            'go-conflictsync': () => this.goScreen('conflictsync'),
            'go-welcome': () => this.goScreen('welcome'),
            'go-test-selector': () => this.goScreen('test-selector'),

            'select-essential': () => this.orchestrateTierSelection('essential'),
            'select-advanced': () => this.orchestrateTierSelection('advanced'),
            'select-premium': () => this.orchestrateTierSelection('premium'),

            'next-question': () => this.nextQuestion(),
            'prev-question': () => this.prevQuestion(),
            'confirm-exit': () => this.showExitConfirm(),
            'modal-cancel': () => this.closeModal(),
            'modal-confirm': () => {
                this.closeModal();
                this.resetCurrentTest();
                this.goScreen('test-selector');
            },

            'download-pdf': () => this.downloadPDF(),
            'copy-cv': () => this.copyCVSkills(),
            'apply-linkedin': () => this.openLinkedIn(),

            'go-comparative': () => this.goScreen('comparative'),
            'refresh-comparative': () => this.renderComparativeChart(),
            'export-comparative': () => this.exportComparativeData(),
            'export-json': () => this.exportAsJSON(),
            'finish': () => this.goScreen('landing')
        };

        const fn = actions[action];
        if (fn) {
            fn();
            this.syncHashState();
        }
    }

    goScreen(screen) {
        const root = this.appRoot;
        
        if (!root) return;

        if (screen === 'test' && !this.state.questions.length) {
            screen = 'test-selector';
        }

        if (screen === 'results' && !this.state.questions.length) {
            screen = 'test-selector';
        }

        const template = document.getElementById(`screen-${screen}`);
        if (!template) {
            console.warn('[Navigation] Missing screen:', screen);
            return;
        }

        this.state.currentScreen = screen;

        root.replaceChildren(template.content.cloneNode(true));

        const newScreen = root.querySelector('.screen');
        newScreen?.classList.add('screen-enter');

        requestAnimationFrame(() => {
            requestAnimationFrame(() => newScreen?.classList.remove('screen-enter'));
        });

        if (screen === 'test') this.renderQuestion();
        if (screen === 'results') setTimeout(() => this.renderResults(), 100);
        if (screen === 'comparative') setTimeout(() => this.renderComparativeChart(), 100);

        this.announceScreenToAccessibility(screen);
        window.scrollTo(0, 0);
        Ui.onScreenChange(screen, root); // pending
    }

    startTest() {
        this.state.currentQuestionIndex = 0;
        this.state.answers = {};
        this.state.timingsMs = {};
        this.state.results = null;
        this.state.resultStored = false;
        this.state.questionStartTs = Date.now();
        this.goScreen('test');
    }

    async orchestrateTierSelection(modeKey) {
        const mode = this.modeConfig[modeKey] || this.modeConfig.essential;

        if (mode.requiresAuth && !this.state.isAuthenticated) {
            alert('Esta evaluación requiere iniciar sesión. Modo demo: se habilitará el acceso para continuar.');
            this.state.isAuthenticated = true;
        }

        if (mode.requiresPremium && !this.state.isPremium) {
            alert('Esta evaluación requiere acceso Premium. Modo demo: se habilitará el acceso para continuar.');
            this.state.isPremium = true;
        }

        this.state.testMode = mode.id;

        try {
            const response = await fetch(mode.sourceFile);
            if (!response.ok) throw new Error(`No se pudo cargar ${mode.sourceFile}`);

            const loadedQuestions = await response.json();
            this.state.questions = Array.isArray(loadedQuestions)
                ? loadedQuestions.slice(0, mode.questionCount)
                : [];
        } catch (error) {
            console.error('[Questions] Load failed:', error);
            alert('No se pudieron cargar las preguntas. Revisa los archivos de datos.');
            return;
        }

        if (!this.state.questions.length) {
            alert('No hay preguntas disponibles para esta evaluación.');
            return;
        }

        this.startTest();
    }

    renderQuestion() {
        const q = this.state.questions[this.state.currentQuestionIndex];
        const total = this.state.questions.length;
        const index = this.state.currentQuestionIndex;
        const block = document.getElementById('questionBlock');

        if (!q || !block) return;

        this.state.questionStartTs = Date.now();

        const progressText = document.getElementById('progressTextInline');
        const progressTotal = document.getElementById('progressTotalInline');
        const progressBar = document.getElementById('progressBar');
        const progressMeta = document.querySelector('.progress-meta');
        const prevButton = document.getElementById('btnPrev');
        const nextButton = document.getElementById('btnNext');
        const answered = this.state.answers[index];

        if (progressText) progressText.textContent = String(index + 1);
        if (progressTotal) progressTotal.textContent = String(total);
        if (progressBar) progressBar.style.width = `${Math.round(((index + 1) / total) * 100)}%`;
        if (progressMeta) {
            progressMeta.setAttribute('aria-valuemax', String(total));
            progressMeta.setAttribute('aria-valuenow', String(index + 1));
        }
        if (prevButton) prevButton.disabled = index === 0;
        if (nextButton) nextButton.textContent = index === total - 1 ? 'Ver resultados' : 'Siguiente';

        const type = window.ScoringEngine?.normalizeQuestionType(q.type) || q.type || 'scale';
        block.innerHTML = `
            <h2 class="question-title">${this.escapeHtml(q.question || q.text || `Pregunta ${index + 1}`)}</h2>
            ${type === 'scale' ? this.renderScaleOptions(q, answered) : this.renderChoiceOptions(q, answered)}
        `
        ;
        this.showSpeedAlert(false);
    }

    

    renderScaleOptions(question, answered) {
        const labels = Array.isArray(question.scaleLabels) ? question.scaleLabels : [];

        return `
            <div class="scale-options" role="radiogroup" aria-label="Escala de respuesta">
                ${[1, 2, 3, 4, 5].map(value => {
                    const label = labels[value - 1] || String(value);
                    const selected = Number(answered) === value;
                    return `
                        <button type="button" class="scale-button${selected ? ' selected' : ''}" data-value="${value}" aria-pressed="${selected}">

                            <span class="scale-label">${this.escapeHtml(label)}</span>
                        </button>
                    `;
                }).join('')}
            </div>
        `;
    }

    renderChoiceOptions(question, answered) {
        const rawOptions = Array.isArray(question.options)
            ? question.options
            : Object.entries(question.options || {}).map(([value, label]) => ({ value, label }));

        return `
            <div class="choice-options" role="radiogroup" aria-label="Opciones de respuesta">
                ${rawOptions.map((option, idx) => {
                    const value = typeof option === 'string' ? option : option.value ?? option.id ?? String.fromCharCode(65 + idx);
                    const label = typeof option === 'string' ? option : option.label ?? option.text ?? value;
                    return `
                        <label class="option${String(answered) === String(value) ? ' selected' : ''}">
                            <input type="radio" name="question" value="${this.escapeHtml(value)}" ${String(answered) === String(value) ? 'checked' : ''}>
                            <span>${this.escapeHtml(label)}</span>
                        </label>
                    `;
                }).join('')}
            </div>
        `;
    }

    selectScaleAnswer(button) {
        this.handleAnswer(button.dataset.value);
        document.querySelectorAll('.scale-button').forEach(btn => {
            const selected = btn === button;
            btn.classList.toggle('selected', selected);
            btn.setAttribute('aria-pressed', String(selected));
        });
    }

    selectMultipleChoiceAnswer(label) {
        const input = label.querySelector('input[name="question"]');
        if (!input) return;

        input.checked = true;
        this.handleAnswer(input.value);
        document.querySelectorAll('label.option').forEach(option => {
            option.classList.toggle('selected', option === label);
        });
    }

handleAnswer(value) {
const index = this.state.currentQuestionIndex;
const now = Date.now();

this.state.answers[index] = value;

if (this.state.questionStartTs) {
    const delta = now - this.state.questionStartTs;
    this.state.timingsMs[index] = delta;

    // UI-only rule: 3-second warning (NO scoring impact)
    const isTooFast = delta < 3000;
    this.showSpeedAlert(isTooFast);
} else {
    this.showSpeedAlert(false);
}
}

    showSpeedAlert(show) {
        document.querySelectorAll('.alert-bar').forEach(alert => alert.remove());

        if (!show) return;

        const alert = document.createElement('div');
        alert.className = 'alert-bar';
        alert.setAttribute('role', 'alert');
        alert.textContent = 'vas muy rapido';

        document.body.appendChild(alert);

        window.setTimeout(() => {
            alert.remove();
        }, 2200);
    }

    nextQuestion() {
        if (!this.hasAnswerForCurrentQuestion()) {
            this.showValidation('Selecciona una respuesta antes de continuar.');
            return;
        }

        this.showValidation('');

        if (this.state.currentQuestionIndex >= this.state.questions.length - 1) {
            this.goScreen('results');
            this.syncHashState();
            return;
        }

        this.state.currentQuestionIndex++;
        this.renderQuestion();
    }

    prevQuestion() {
        if (this.state.currentQuestionIndex === 0) return;
        this.state.currentQuestionIndex--;
        this.showValidation('');
        this.renderQuestion();
    }

    hasAnswerForCurrentQuestion() {
        const answer = this.state.answers[this.state.currentQuestionIndex];
        return answer !== undefined && answer !== null && answer !== '';
    }

    skipTestDevMode() {
        if (!this.state.questions.length) {
            this.orchestrateTierSelection(this.state.testMode);
            return;
        }

        this.state.questions.forEach((q, index) => {
            if (this.state.answers[index] !== undefined) return;
            const type = window.ScoringEngine?.normalizeQuestionType(q.type) || q.type || 'scale';
            this.state.answers[index] = type === 'scale' ? 3 : this.getFirstChoiceValue(q, index);
        });

        this.goScreen('results');
        this.syncHashState();
    }

    getFirstChoiceValue(question, index = 0) {
        if (Array.isArray(question.options) && question.options.length) {
            const option = question.options[0];
            return typeof option === 'string' ? option : option.value ?? option.id ?? 'A';
        }

        const keys = Object.keys(question.options || {});
        return keys[0] || String.fromCharCode(65 + index);
    }

    showValidation(message) {
        const box = document.getElementById('questionValidation');
        if (!box) return;

        box.textContent = message;
        box.hidden = !message;
    }

    showExitConfirm() {
        const template = document.getElementById('modal-confirm');
        if (!template || document.getElementById('modalOverlay')) return;
        document.body.appendChild(template.content.cloneNode(true));
    }

    closeModal() {
        document.getElementById('modalOverlay')?.remove();
    }

    resetCurrentTest() {
        this.state.currentQuestionIndex = 0;
        this.state.answers = {};
        this.state.timingsMs = {};
        this.state.questionStartTs = null;
        this.state.rapidBlocked = {};
        this.state.results = null;
        this.state.resultStored = false;
        this.state.questions = [];
        this.showValidation('');
    }

    renderResults() {
        if (typeof window.ScoringEngine === 'undefined') {
            console.error('Missing ScoringEngine');
            return;
        }

        const config = {
            dimensions: this.state.scoringConfig?.dimensions || {},
            profiles: this.state.profilesConfig || {}
        };

        this.state.results = window.ScoringEngine.calculateScores(
            this.state.answers,
            this.state.questions,
            config
        );

        this.bindResultsToDOMView();

        if (window.Analytics && !this.state.resultStored) {
            window.Analytics.storeResult(this.state.results, this.state.demographics || {});
            this.state.resultStored = true;
        }
    }

    bindResultsToDOMView() {
        const r = this.state.results;
        if (!r) return;

        const globalEl = document.getElementById('res-global-index');
        if (globalEl) globalEl.textContent = r.globalIndex;

        const tierEl = document.getElementById('resultsTierLabel');
        if (tierEl) tierEl.textContent = this.activeMode.label;

        const profileEl = document.getElementById('res-profile-name');
        if (profileEl) profileEl.textContent = r.primaryProfile?.name || 'Perfil';

        const profileDuplicateEl = document.getElementById('res-profile-name-duplicate');
        if (profileDuplicateEl) profileDuplicateEl.textContent = r.primaryProfile?.name || 'Perfil';

        const descEl = document.getElementById('res-profile-description');
        if (descEl) descEl.textContent = r.primaryProfile?.description || '';

        const interpretationEl = document.getElementById('interpretationText');
        if (interpretationEl) interpretationEl.textContent = r.primaryProfile?.interpretation || r.primaryProfile?.description || '';

        const strengths = document.getElementById('strengthsList');
        if (strengths) {
            const profileStrengths = r.primaryProfile?.strengths || [];
            strengths.innerHTML = (profileStrengths.length ? profileStrengths : Object.keys(r.dimensions || {}))
                .map(item => typeof item === 'string'
                    ? `<div class="strength-item">${this.escapeHtml(item)}</div>`
                    : `<div class="strength-item"><strong>${this.escapeHtml(item.title || '')}</strong><span>${this.escapeHtml(item.description || '')}</span></div>`)
                .join('');
        }

        const softskills = document.getElementById('softskillsList');
        if (softskills) {
            softskills.innerHTML = (r.primaryProfile?.softSkills || [])
                .map(skill => `<span class="skill-pill">${this.escapeHtml(skill)}</span>`)
                .join('');
        }

        const dimensionsChartBox = document.getElementById('dimensionsChartBox');
        if (dimensionsChartBox) {
            dimensionsChartBox.innerHTML = Object.entries(r.dimensions || {})
                .map(([dim, data]) => `
                    <div class="dimension-row">
                        <span>${this.escapeHtml(this.getDimensionLabel(dim))}</span>
                        <div class="dimension-track"><div class="dimension-fill" style="width:${data.relativeScore}%"></div></div>
                        <strong>${data.relativeScore}</strong>
                    </div>
                `)
                .join('');
        }

        const percentilesGrid = document.getElementById('percentilesGrid');
        if (percentilesGrid) {
            percentilesGrid.innerHTML = Object.entries(r.dimensions || {})
                .map(([dim, data]) => `<div class="percentile-card"><span>${this.escapeHtml(this.getDimensionLabel(dim))}</span><strong>${data.relativeScore}</strong></div>`)
                .join('');
        }

        const profileBox = document.getElementById('primaryProfileBox');
        if (profileBox && r.primaryProfile) {
            profileBox.innerHTML = `
                <h3>${this.escapeHtml(r.primaryProfile.name)}</h3>
                <p>${r.primaryProfile.affinityScore}% match</p>
            `;
        }

        const radar = document.getElementById('radarChartCanvas');
        if (radar && window.ChartBuilder) {
            window.ChartBuilder.renderThreeLayerRadar(radar, r, this.state.scoringConfig, this.state.testMode);
        }

        this.renderPsychometricValidation();
    }

    renderPsychometricValidation() {
        const metrics = this.calculatePsychometricValidation();
        const values = {
            speed: metrics.speed,
            consistency: metrics.consistency,
            coherence: metrics.coherence,
            reliability: metrics.reliability
        };

        Object.entries(values).forEach(([key, value]) => {
            const textEl = document.getElementById(`psy-${key}`);
            const barEl = document.getElementById(`psy-${key}-bar`);

            if (textEl) textEl.textContent = `${value}%`;
            if (barEl) requestAnimationFrame(() => { barEl.style.width = `${value}%`; });
        });

        const statusEl = document.getElementById('psychometricStatus');
        if (statusEl) {
            statusEl.textContent = `Fiabilidad: ${metrics.classification}`;
            statusEl.dataset.level = metrics.classification.toLowerCase();
        }
    }

    calculatePsychometricValidation() {
        const totalQuestions = this.state.questions.length || Object.keys(this.state.answers).length || 1;
        const answers = Array.from({ length: totalQuestions }, (_, index) => this.state.answers[index])
            .filter(value => value !== undefined && value !== null && value !== '');

        const numericAnswers = answers
            .map(value => Number(value))
            .filter(value => Number.isFinite(value));

        const timings = Object.values(this.state.timingsMs || {})
            .map(value => Number(value))
            .filter(value => Number.isFinite(value) && value > 0);

        const tierSpeed = {
            essential: { min: 1800, ideal: 6500, max: 18000 },
            advanced: { min: 2400, ideal: 8500, max: 24000 },
            premium: { min: 2800, ideal: 10000, max: 30000 }
        }[this.state.testMode] || { min: 2000, ideal: 7500, max: 22000 };

        const avgMs = timings.length
            ? timings.reduce((sum, value) => sum + value, 0) / timings.length
            : tierSpeed.ideal;

        const rapidCount = timings.filter(value => value < tierSpeed.min).length;
        const rapidRate = timings.length ? rapidCount / timings.length : 0;
        const speedDistance = Math.abs(avgMs - tierSpeed.ideal) / tierSpeed.ideal;
        const speed = this.clampScore(100 - rapidRate * 62 - speedDistance * 24);

        const deltas = [];
        for (let i = 1; i < numericAnswers.length; i++) {
            deltas.push(Math.abs(numericAnswers[i] - numericAnswers[i - 1]));
        }

        const avgDelta = deltas.length
            ? deltas.reduce((sum, value) => sum + value, 0) / deltas.length
            : 1.2;
        const extremeRate = deltas.length
            ? deltas.filter(value => value >= 4).length / deltas.length
            : 0;

        const counts = numericAnswers.reduce((acc, value) => {
            acc[value] = (acc[value] || 0) + 1;
            return acc;
        }, {});
        const dominantRate = numericAnswers.length
            ? Math.max(...Object.values(counts)) / numericAnswers.length
            : 0;

        const consistency = this.clampScore(100 - avgDelta * 12 - extremeRate * 34 - Math.max(0, dominantRate - 0.68) * 42);
        const answeredRate = answers.length / totalQuestions;
        const coherence = this.clampScore(100 - extremeRate * 58 - Math.max(0, 0.78 - answeredRate) * 60 - rapidRate * 22);
        const reliability = this.clampScore((speed * 0.24) + (consistency * 0.3) + (coherence * 0.34) + (answeredRate * 100 * 0.12));

        return {
            speed,
            consistency,
            coherence,
            reliability,
            classification: reliability >= 78 ? 'Alta' : reliability >= 56 ? 'Media' : 'Baja'
        };
    }

    clampScore(value) {
        return Math.max(0, Math.min(100, Math.round(value)));
    }

    downloadPDF() { alert('PDF export'); }
    copyCVSkills() { alert('Copy skills'); }
    openLinkedIn() { alert('LinkedIn'); }

    renderComparativeChart() {
        if (!window.Analytics || !window.ChartBuilder) return;

        const field = document.getElementById('groupBySelect')?.value || 'country';
        const groupedData = window.Analytics.prepareComparativeData(field);
        const canvas = document.getElementById('comparativeRadar');
        const stats = window.Analytics.getSummaryStats();

        if (canvas) {
            window.ChartBuilder.comparativeRadarChart(canvas, groupedData);
        }

        const totalEl = document.getElementById('statTotal');
        const groupsEl = document.getElementById('statGroups');
        const updateEl = document.getElementById('statLastUpdate');

        if (totalEl) totalEl.textContent = stats.totalResults;
        if (groupsEl) groupsEl.textContent = Object.keys(groupedData).length;
        if (updateEl) updateEl.textContent = new Date().toLocaleDateString('es-ES');
    }

    exportComparativeData() {
        const field = document.getElementById('groupBySelect')?.value || 'country';
        window.Analytics?.exportComparativeAsCSV(field);
    }

    exportAsJSON() {
        window.Analytics?.exportAsJSON();
    }

    getDimensionLabel(key) {
        return this.state.scoringConfig?.dimensions?.[key] || key;
    }

    escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]);
    }

    syncHashState() {
        window.location.hash = `#${this.state.currentScreen}`;
    }

    announceScreenToAccessibility(screen) {
        console.log('Screen:', screen);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.appInstance = new ConflictSyncApp();
});
