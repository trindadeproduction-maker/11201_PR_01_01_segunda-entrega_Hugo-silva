// ConflictSync Nexus 2026 - Main App
class ConflictSyncApp {
    constructor() {
        this.currentScreen = 'landing';
        this.currentQuestion = 0;
        this.answers = {};
        this.questionTimings = {};
        this.questionStartTimestamp = null;
        this.quickResponseBlocked = {};
        this.minResponseMs = 2000;
        this.demographics = {};
        this.results = null;
        this.questions = [];
        this.profiles = {};
        this.scoring = {};
        this.scaleResizeHandler = null;

        this.init();
    }

    async init() {
        await this.loadData();
        this.setupEventListeners();
        // Respect location.hash for deep linking (e.g. #welcome, #conflictsync)
        const initial = (window.location.hash && window.location.hash.replace('#', '')) || 'landing';
        // Ensure known screen
        const known = document.getElementById(`screen-${initial}`) ? initial : 'landing';
        this.goScreen(known);

        // Handle back/forward navigation
        window.addEventListener('hashchange', () => {
            const screen = (window.location.hash && window.location.hash.replace('#', '')) || 'landing';
            if (screen !== this.currentScreen) this.goScreen(screen);
        });
    }

    async loadData() {
        try {
            const [questionsRes, scoringRes, profilesRes] = await Promise.all([
                fetch('data/questions.json'),
                fetch('data/scoring.json'),
                fetch('data/profiles.json')
            ]);

            this.questions = await questionsRes.json();
            this.scoring = await scoringRes.json();
            this.profiles = await profilesRes.json();
        } catch (error) {
            console.error('Error loading data:', error);
        }
    }

    setupEventListeners() {
        const app = document.getElementById('app');

        app.addEventListener('click', (e) => {
            const action = e.target.closest('[data-action]');
            if (action) {
                this.handleAction(action.dataset.action, e);
                return;
            }

            const scaleBtn = e.target.closest('button.scale-button');
            if (scaleBtn) {
                const group = scaleBtn.closest('.scale-container');
                group?.querySelectorAll('button.scale-button').forEach(btn => btn.classList.remove('selected'));
                scaleBtn.classList.add('selected');
                this.handleScaleAnswer(scaleBtn.dataset.value);
                return;
            }

            // click on multiple-choice label: select immediately and save
            const optLabel = e.target.closest('label.option');
            if (optLabel) {
                const input = optLabel.querySelector('input[type="radio"]');
                if (input) {
                    input.checked = true;
                    const parent = optLabel.parentElement;
                    parent?.querySelectorAll('label.option').forEach(l => l.classList.remove('selected'));
                    optLabel.classList.add('selected');
                    this.handleAnswer(input.value);
                }
            }
        });

        const processPointerSelection = (e) => {
            const btn = e.target.closest('button.scale-button');
            if (btn) {
                btn.classList.add('flipped');
                const group = btn.closest('.scale-container');
                group?.querySelectorAll('button.scale-button').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                this.handleScaleAnswer(btn.dataset.value);
                setTimeout(() => btn.classList.remove('flipped'), 900);
                return;
            }

            const lbl = e.target.closest('label.option');
            if (lbl) {
                const input = lbl.querySelector('input[type="radio"]');
                if (input) {
                    input.checked = true;
                    const parent = lbl.parentElement;
                    parent?.querySelectorAll('label.option').forEach(l => l.classList.remove('selected'));
                    lbl.classList.add('selected');
                    this.handleAnswer(input.value);
                }
            }
        };

        app.addEventListener('pointerdown', processPointerSelection, { passive: true });
        app.addEventListener('touchstart', processPointerSelection, { passive: true });

        app.addEventListener('change', (e) => {
            if (e.target.matches('input[name="question"]')) {
                this.handleAnswer(e.target.value);
            }
        });
    }

    handleAction(action, event) {
        event?.preventDefault();

        const actions = {
            'go-landing': () => this.goScreen('landing'),
            'go-intro': () => this.goScreen('intro'),
            'go-benefits': () => this.goScreen('benefits'),
            'go-conflictsync': () => this.goScreen('conflictsync'),
            'go-welcome': () => this.goScreen('welcome'),
            'start-test': () => this.startTest(),
            'next-question': () => this.nextQuestion(),
            'prev-question': () => this.prevQuestion(),
            'confirm-exit': () => this.showExitConfirm(),
            'modal-cancel': () => this.closeModal(),
            'modal-confirm': () => { this.closeModal(); this.goScreen('landing'); },
            'download-pdf': () => this.downloadPDF(),
            'copy-cv': () => this.copyCVSkills(),
            'apply-linkedin': () => this.openLinkedIn(),
            'get-recommendations': () => this.goScreen('demographics'),
            'go-results': () => this.goScreen('results'),
            'skip-demographics': () => this.skipDemographics(),
            'submit-demographics': () => this.submitDemographics(),
            'go-comparative': () => this.goScreen('comparative'),
            'refresh-comparative': () => this.renderComparativeChart(),
            'export-comparative': () => this.exportComparativeData(),
            'export-json': () => Analytics.exportAsJSON(),
            'finish': () => this.goScreen('landing')
        };

        if (actions[action]) {
            actions[action]();
            // reflect navigation in URL hash when screen changed (use Ui helper if available)
            if (typeof Ui !== 'undefined' && Ui && typeof Ui.setHash === 'function') {
                Ui.setHash(this.currentScreen);
            } else {
                try { if (this.currentScreen) window.location.hash = `#${this.currentScreen}`; } catch (e) {}
            }
        }
    }

    goScreen(screen) {
        const app = document.getElementById('app');

        if (this.scaleResizeHandler) {
            window.removeEventListener('resize', this.scaleResizeHandler);
            this.scaleResizeHandler = null;
        }

        // graceful transition: render new template inside #app and animate entrance
        const template = document.getElementById(`screen-${screen}`);
        if (!template) return;

        this.currentScreen = screen;

        // clear existing content with a small fade (if present)
        const existing = app.firstElementChild;
        if (existing) {
            existing.classList.add('screen-exit');
            // remove after animation
            setTimeout(() => { if (existing && existing.parentNode === app) existing.remove(); }, 220);
        }

        const clone = template.content.cloneNode(true);
        app.appendChild(clone);

        // animate entrance
        const newScreen = app.querySelector('.screen');
        if (newScreen) {
            newScreen.classList.add('screen-enter');
            // force layout then remove class to trigger CSS transition
            requestAnimationFrame(() => requestAnimationFrame(() => newScreen.classList.remove('screen-enter')));
            // focus first meaningful element for accessibility
            setTimeout(() => {
                const focusEl = newScreen.querySelector('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');
                if (focusEl) {
                    if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1');
                    focusEl.style.outline = 'none';
                    focusEl.style.boxShadow = 'none';
                    focusEl.focus();
                }
            }, 260);
        }

        if (screen === 'test') {
            this.renderQuestion();
        }

        if (screen === 'results') {
            setTimeout(() => this.renderResults(), 100);
        }

        if (screen === 'comparative') {
            setTimeout(() => this.renderComparativeChart(), 100);
        }

        const labels = {
            landing: 'Pantalla principal cargada.',
            intro: 'Introducción lista para comenzar.',
            benefits: 'Beneficios visibles.',
            test: 'Evaluación iniciada.',
            results: 'Resultados disponibles.',
            demographics: 'Formulario demográfico listo.',
            closure: 'Ruta de cierre lista.'
        };

        if (typeof Ui !== 'undefined' && Ui && typeof Ui.announce === 'function') {
            Ui.announce(labels[screen] || 'Pantalla actualizada.');
        }

        window.scrollTo(0, 0);
    }

    startTest() {
        this.currentQuestion = 0;
        this.answers = {};
        this.questionTimings = {};
        this.quickResponseBlocked = {};
        this.questionStartTimestamp = null;
        this.goScreen('test');
    }

    renderQuestion() {
        if (!this.questions.length) return;

        const q = this.questions[this.currentQuestion];
        const block = document.getElementById('questionBlock');
        const questionHint = document.getElementById('questionHint');

        if (!block) return;

        block.innerHTML = '';

        const typeLabel = document.createElement('div');
        typeLabel.className = 'question-type';
        typeLabel.textContent = this.getQuestionType(q);

        const title = document.createElement('h3');
        title.className = 'question-title';
        title.textContent = q.question;

        block.appendChild(typeLabel);
        block.appendChild(title);

        if (q.type === 'scale') {
            this.renderScaleQuestion(q, block);
            if (questionHint) {
                questionHint.textContent = q.scaleLabels && q.scaleLabels.length
                    ? 'Selecciona el número que mejor describe tu respuesta.'
                    : 'Selecciona una respuesta en la escala del 1 al 5.';
            }
        } else {
            this.renderMultipleChoice(q, block);
            if (questionHint) {
                questionHint.textContent = q.type === 'scenario'
                    ? 'Lee el escenario con atención y elige la opción que más se parezca a tu reacción.'
                    : 'Elige la alternativa que mejor describa tu comportamiento.';
            }
        }

        this.questionStartTimestamp = performance.now();
        this.hideValidationMessage();
        delete this.quickResponseBlocked[this.currentQuestion];
        this.updateProgress();
        this.updateButtons();
    }

    renderScaleQuestion(q, container) {
        const wrapper = document.createElement('div');
        wrapper.className = 'scale-container';

        if (this.scaleResizeHandler) {
            window.removeEventListener('resize', this.scaleResizeHandler);
        }

        const labels = q.scaleLabels || ['Nada parecido', 'Poco parecido', 'Depende', 'Bastante parecido', 'Me representa muchísimo'];

        for (let i = 1; i <= 5; i++) {
            const row = document.createElement('div');
            row.className = 'scale-row';
            const btn = document.createElement('button');
            btn.className = 'scale-button';
            btn.dataset.value = i;
            btn.type = 'button';

            if (this.answers[this.currentQuestion] == i) {
                btn.classList.add('selected');
            }

            // create inner faces for flip effect: front (number) and back (label)
            const inner = document.createElement('span');
            inner.className = 'scale-inner';

            const front = document.createElement('span');
            front.className = 'scale-front';
            front.textContent = i;

            const back = document.createElement('span');
            back.className = 'scale-back';
            back.textContent = labels[i - 1];

            inner.appendChild(front);
            inner.appendChild(back);
            btn.appendChild(inner);

            row.appendChild(btn);
            wrapper.appendChild(row);
        }

        container.appendChild(wrapper);

        // after appended, compute widths so button adapts to the larger of front/back
        const adjustWidths = () => {
            wrapper.querySelectorAll('button.scale-button').forEach(btn => {
                const front = btn.querySelector('.scale-front');
                const back = btn.querySelector('.scale-back');
                if (!front || !back) return;
                // reset width to natural size before measuring
                btn.style.width = 'auto';
                // force layout
                const fw = front.offsetWidth;
                const bw = back.offsetWidth;
                const pad = 28; // allow some horizontal padding
                const target = Math.max(fw, bw) + pad;
                btn.style.width = target + 'px';
            });
        };

        // initial adjust and on resize
        adjustWidths();
        this.scaleResizeHandler = () => adjustWidths();
        window.addEventListener('resize', this.scaleResizeHandler);
    }

    renderMultipleChoice(q, container) {
        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'question-options';

        const options = ['A', 'B', 'C', 'D'];

        options.forEach(opt => {
            const label = document.createElement('label');
            label.className = 'option';
            if (this.answers[this.currentQuestion] === opt) {
                label.classList.add('selected');
            }

            const input = document.createElement('input');
            input.type = 'radio';
            input.name = 'question';
            input.value = opt;
            input.checked = this.answers[this.currentQuestion] === opt;

            const key = document.createElement('span');
            key.className = 'choice-key';
            key.textContent = opt;

            const text = document.createElement('span');
            text.textContent = q.options[opt];

            label.appendChild(input);
            label.appendChild(key);
            label.appendChild(text);
            optionsDiv.appendChild(label);
        });

        container.appendChild(optionsDiv);
    }

    handleAnswer(value) {
        if (this.isRapidResponse()) {
            this.quickResponseBlocked[this.currentQuestion] = true;
            this.showValidationMessage();
            this.updateButtons();
            return;
        }

        delete this.quickResponseBlocked[this.currentQuestion];
        this.answers[this.currentQuestion] = value;
        this.recordQuestionTiming();
        this.updateButtons();
        if (typeof Ui !== 'undefined' && Ui && typeof Ui.announce === 'function') {
            Ui.announce('Respuesta registrada. Puedes avanzar cuando quieras.');
        }
    }

    handleScaleAnswer(value) {
        if (this.isRapidResponse()) {
            this.quickResponseBlocked[this.currentQuestion] = true;
            this.showValidationMessage();
            this.updateButtons();
            return;
        }

        delete this.quickResponseBlocked[this.currentQuestion];
        this.answers[this.currentQuestion] = parseInt(value, 10);
        this.recordQuestionTiming();
        this.updateButtons();
        if (typeof Ui !== 'undefined' && Ui && typeof Ui.announce === 'function') {
            Ui.announce('Respuesta registrada. Puedes avanzar cuando quieras.');
        }
    }

    isRapidResponse() {
        return this.questionStartTimestamp !== null && (performance.now() - this.questionStartTimestamp) < this.minResponseMs;
    }

    showValidationMessage() {
        const el = document.getElementById('questionValidation');
        if (!el) return;

        el.textContent = 'Please take a moment to read the question before answering.';
        el.hidden = false;
        el.setAttribute('aria-live', 'polite');
    }

    hideValidationMessage() {
        const el = document.getElementById('questionValidation');
        if (!el) return;

        el.hidden = true;
        el.textContent = '';
    }

    recordQuestionTiming() {
        if (this.questionStartTimestamp === null) return;
        if (this.questionTimings[this.currentQuestion] !== undefined) return;

        const elapsedMs = performance.now() - this.questionStartTimestamp;
        this.questionTimings[this.currentQuestion] = elapsedMs;
    }

    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.renderQuestion();
        } else {
            this.finishTest();
        }
    }

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.renderQuestion();
        }
    }

    updateProgress() {
        const total = this.questions.length;
        const current = this.currentQuestion + 1;
        const percentage = (current / total) * 100;

        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');
        const progressTextInline = document.getElementById('progressTextInline');
        const progressTotalInline = document.getElementById('progressTotalInline');
        const progressMeta = document.querySelector('.progress-meta');

        if (progressBar) progressBar.style.width = percentage + '%';
        if (progressText) progressText.textContent = `${current} / ${total}`;
        if (progressTextInline) progressTextInline.textContent = `${current}`;
        if (progressTotalInline) progressTotalInline.textContent = `${total}`;
        if (progressMeta) progressMeta.setAttribute('aria-valuenow', String(current));
    }

    updateButtons() {
        const btnPrev = document.getElementById('btnPrev');
        const btnNext = document.getElementById('btnNext');
        const currentAnswer = this.answers[this.currentQuestion];
        const hasAnswer = currentAnswer !== undefined && currentAnswer !== null;
        const isBlocked = this.quickResponseBlocked[this.currentQuestion] === true;

        if (btnPrev) {
            if (this.currentQuestion === 0) {
                btnPrev.style.opacity = '0';
                btnPrev.style.pointerEvents = 'none';
            } else {
                btnPrev.style.opacity = '1';
                btnPrev.style.pointerEvents = 'auto';
            }
        }

        if (btnNext) {
            btnNext.disabled = !hasAnswer || isBlocked;
            btnNext.setAttribute('aria-disabled', String(!hasAnswer || isBlocked));
            btnNext.textContent = this.currentQuestion === this.questions.length - 1 ? 'Finalizar' : 'Siguiente';
        }
    }

    finishTest() {
        this.calculateResults();
        this.goScreen('results');
    }

    calculateResults() {
        this.results = Scoring.calculate(this.answers, this.questions, this.scoring, this.profiles);
        this.results.questionTimings = { ...this.questionTimings };
        
        // Store result with demographics
        Analytics.storeResult(this.results, this.demographics);
    }

    skipDemographics() {
        this.demographics = { age: '', gender: '', country: '', customField: '' };
        Analytics.storeResult(this.results, this.demographics);
        this.goScreen('closure');
    }

    submitDemographics() {
        const form = document.getElementById('demographicsForm');
        if (!form) {
            this.skipDemographics();
            return;
        }

        const formData = new FormData(form);
        this.demographics = {
            age: formData.get('age') || '',
            gender: formData.get('gender') || '',
            country: formData.get('country') || '',
            customField: formData.get('custom') || ''
        };

        Analytics.storeResult(this.results, this.demographics);
        this.goScreen('closure');
    }

    renderComparativeChart() {
        const canvas = document.getElementById('comparativeRadar');
        if (!canvas) return;

        const groupByField = document.getElementById('groupBySelect')?.value || 'country';
        const comparative = Analytics.prepareComparativeData(groupByField);

        if (Object.keys(comparative).length === 0) {
            alert('No hay suficientes datos para realizar comparación.');
            return;
        }

        const options = {
            maxValue: 100,
            seriesColors: [
                '#0E5BA8', '#10B981', '#F59E0B', '#EC4899', '#EF4444', '#8B5CF6',
                '#06B6D4', '#84CC16', '#F97316', '#D946EF', '#14B8A6', '#3B82F6'
            ]
        };

        ChartBuilder.comparativeRadarChart(canvas, comparative, options);

        // Update stats
        const stats = Analytics.getSummaryStats();
        const statField = groupByField === 'age' ? 'byAge' : groupByField === 'gender' ? 'byGender' : 'byCountry';
        document.getElementById('statTotal').textContent = stats.totalResults;
        document.getElementById('statGroups').textContent = stats[statField];
        document.getElementById('statLastUpdate').textContent = 'Hoy';
    }

    exportComparativeData() {
        const groupByField = document.getElementById('groupBySelect')?.value || 'country';
        Analytics.exportComparativeAsCSV(groupByField);
    }

    renderResults() {
        if (!this.results) return;

        // 1. Asignación de Valores de Cabecera Dinámica (Banner Superior)
        const resIcon = document.getElementById('res-profile-icon');
        if (resIcon && typeof Utils !== 'undefined' && Utils.getProfileIcon) {
            resIcon.innerText = Utils.getProfileIcon(this.results.primaryProfile.toLowerCase());
        }

        const resName = document.getElementById('res-profile-name');
        if (resName) resName.innerText = this.results.primaryProfile;

        const resNameDup = document.getElementById('res-profile-name-duplicate');
        if (resNameDup) resNameDup.innerText = this.results.primaryProfile;

        const resClassification = document.getElementById('res-classification');
        if (resClassification) resClassification.innerText = this.results.classification || "Nivel Avanzado";

        const resDesc = document.getElementById('res-profile-description');
        if (resDesc) resDesc.innerText = this.results.interpretation || '';

        // 2. Métrica Central e Interpretación Relacional
        const resGlobalIndex = document.getElementById('res-global-index');
        if (resGlobalIndex) resGlobalIndex.innerText = Utils.formatNumber(this.results.globalIndex);

        const resClassDesc = document.getElementById('res-classification-desc');
        if (resClassDesc) resClassDesc.innerText = this.results.classificationDescription || 'Nivel de consistencia evaluado de forma óptima.';

        // 3. Renderizado del Gráfico Radar de la Constelación Psicológica
        setTimeout(() => {
            const canvas = document.getElementById('radarChart');
            const legend = document.getElementById('radarLegend');
            if (legend && this.results.percentiles) {
                legend.innerHTML = Object.entries(this.results.percentiles).map(([name, value]) => {
                    const color = typeof ChartBuilder !== 'undefined'
                        ? ChartBuilder.getDimensionColor(name)
                        : '#0E5BA8';
                    return `
                        <div class="radar-legend-item">
                            <span class="legend-key" style="background: ${color};"></span>
                            <span class="legend-name">${name}</span>
                            <span class="legend-value">${value}%</span>
                        </div>
                    `;
                }).join('');
            }

            if (canvas && typeof ChartBuilder !== 'undefined') {
                ChartBuilder.radarChart(canvas, this.results.profiles, this.results.percentiles);
            }
        }, 150);

        // 4. Texto Completo de la Interpretación Estratégica Inferior
        const interpretationText = document.getElementById('interpretationText');
        if (interpretationText) {
            interpretationText.textContent = this.results.detailedInterpretation || this.results.interpretation;
        }

        // 5. Construcción e inyección de la Retícula de Enfoques (Percentiles)
        const percentilesGrid = document.getElementById('percentilesGrid');
        if (percentilesGrid && this.results.percentiles) {
            percentilesGrid.innerHTML = Object.entries(this.results.percentiles).map(([name, value]) => {
                const borderColour = typeof Utils !== 'undefined' ? Utils.getColorByProfile(name.toLowerCase()) : '#0E5BA8';
                return `
                    <div class="percentile-item" style="border-left: 4px solid ${borderColour};">
                        <div class="percentile-fill" style="width: ${value}%;"></div>
                        <div class="percentile-meta">
                            <span class="percentile-name">${name}</span>
                            <span class="percentile-value">${value}%</span>
                        </div>
                    </div>
                `;
            }).join('');
        }

        // 6. Construcción e inyección del Listado de Fortalezas Clave
        const strengthsList = document.getElementById('strengthsList');
        if (strengthsList && this.results.strengths) {
            strengthsList.innerHTML = this.results.strengths.map(s => `
                <div class="strength-item">
                    <div class="strength-icon">✓</div>
                    <div class="strength-info">
                        <h4>${s.title}</h4>
                        <p>${s.description}</p>
                    </div>
                </div>
            `).join('');
        }

        // 7. Construcción de las Etiquetas de Soft Skills Relacionadas
        const softskillsList = document.getElementById('softskillsList');
        if (softskillsList && this.results.softSkills) {
            softskillsList.innerHTML = this.results.softSkills.map(skill =>
                `<span class="skill-badge">${skill}</span>`
            ).join('');
        }
    }

    showExitConfirm() {
        const modalTemplate = document.getElementById('modal-confirm');
        const clone = modalTemplate.content.cloneNode(true);

        document.getElementById('app').appendChild(clone);
    }

    closeModal() {
        const overlay = document.getElementById('modalOverlay');
        if (overlay) overlay.remove();
    }

    downloadPDF() {
        if (!this.results) return;

        const html = this.generatePDFContent();
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `ConflictSync-${this.results.primaryProfile}.pdf`;
        link.click();
    }

    generatePDFContent() {
        return `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <title>ConflictSync Result</title>
                <style>
                    body { font-family: Arial; margin: 40px; color: #333; }
                    h1 { color: #0E5BA8; }
                    .section { margin: 30px 0; }
                    table { width: 100%; border-collapse: collapse; }
                    td { padding: 10px; border: 1px solid #ddd; }
                </style>
            </head>
            <body>
                <h1>ConflictSync Nexus 2026</h1>
                <h2>Tu Dimension de Resolución de Conflictos</h2>
                
                <div class="section">
                    <h3>Dimension Predominante</h3>
                    <p><strong>${this.results.primaryProfile}</strong></p>
                    <p>${this.results.interpretation}</p>
                </div>

                <div class="section">
                    <h3>Índice Global</h3>
                    <p>${this.results.globalIndex}/100 - ${this.results.classification}</p>
                </div>

                <div class="section">
                    <h3>Fortalezas</h3>
                    <ul>
                        ${this.results.strengths.map(s => `<li>${s.title}: ${s.description}</li>`).join('')}
                    </ul>
                </div>

                <div class="section">
                    <h3>Soft Skills</h3>
                    <p>${this.results.softSkills.join(', ')}</p>
                </div>

                <div class="section">
                    <p><em>Documento generado desde ConflictSync Nexus 2026</em></p>
                </div>
            </body>
            </html>
        `;
    }

    copyCVSkills() {
        if (!this.results) return;

        const skills = [
            `Dimension: ${this.results.primaryProfile}`,
            `Índice de Inteligencia Relacional: ${this.results.globalIndex}/100`,
            `Competencias: ${this.results.softSkills.join(', ')}`
        ].join('\n');

        navigator.clipboard.writeText(skills).then(() => {
            alert('Habilidades copiadas al portapapeles');
        });
    }

    openLinkedIn() {
        window.open('https://www.linkedin.com', '_blank', 'noopener,noreferrer');
    }

    getQuestionType(q) {
        if (q.type === 'scale') return 'ESCALA 1-5';
        if (q.type === 'multiple') return 'OPCIÓN MÚLTIPLE';
        if (q.type === 'scenario') return 'ESCENARIO';
        return 'PREGUNTA';
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new ConflictSyncApp();
});