// js/script.js

// 1. Estado global del Test
let currentQuestionIndex = 0;
let currentQuestion = null;
let userScores = { mediador: 0, competitivo: 0, evitativo: 0, colaborativo: 0, conciliador: 0, dominante: 0 };

// Almacenamiento específico de valores para control espejo
let mirrorAnswers = { p27: 0, p28: 0, p29: 0, p30: 0, p31: 0, p32: 0, p33: 0, p34: 0, p35: 0, p36: 0, p37: 0, p38: 0 };

// Timers y microinteracciones
let timerInterval = null;
let timerRemaining = 0;
let questionStartTime = 0;
const TIMER_DURATION = 20; // segundos por microinteracción temporizada

// Badges almacenadas en localStorage (persistencia)
const BADGES_KEY = 'conflictsync_badges';
const badgeHighlightEl = document.getElementById('badge-highlight');
const BADGE_DEFINITIONS = {
    midpoint: { icon: '🏁', title: 'Mitad del Test', desc: 'Alcanzaste la mitad del recorrido.', color: 'var(--brand-success)' },
    fastThinker: { icon: '⚡', title: 'Decisión Rápida', desc: 'Respondiste a una pregunta cronometrada a tiempo.', color: 'var(--brand-accent)' },
    consistencyMaster: { icon: '🧠', title: 'Consistencia Avanzada', desc: 'Tu perfil mostró coherencia psicométrica alta.', color: 'var(--brand-primary)' },
    conflictResolver: { icon: '🔧', title: 'Resolutor de Conflictos', desc: 'Tu CRI demuestra foco en resultados con control relacional.', color: 'var(--brand-dark)' }
};

// 2. Elementos de la Interfaz (DOM)
const screens = {
    landing: document.getElementById('screen-landing'),
    onboarding: document.getElementById('screen-onboarding'),
    introTest: document.getElementById('screen-intro-test'),
    quiz: document.getElementById('screen-quiz'),
    results: document.getElementById('screen-results')
};

const btnToOnboarding = document.getElementById('btn-to-onboarding');
const btnToIntro = document.getElementById('btn-to-intro');
const btnStartQuiz = document.getElementById('btn-start-quiz');
const btnRestart = document.getElementById('btn-restart');

const questionTextElement = document.getElementById('question-text');
const phaseLabelElement = document.getElementById('phase-label');
const phaseTitleTextElement = document.getElementById('phase-title-text');
const phaseIconElement = document.getElementById('phase-icon');
const phaseTitleCard = document.getElementById('phase-title-card');
const swipeCardsContainer = document.getElementById('swipe-cards');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const midpointEl = document.getElementById('midpoint-hito');
const btnMidContinue = document.getElementById('btn-mid-continue');

const PHASE_ICONS = {
    1: '🧭',
    2: '🧠',
    3: '⚖️',
    4: '🗣️',
    5: '🚀',
    6: '🎭',
    7: '🪞',
    8: '✅'
};

// toast feedback element (created on demand)
let toastEl = null;

// 3. Sistema SPA de intercambio de pantallas
function showScreen(screenToShow) {
    Object.values(screens).forEach(screen => screen.classList.add('hidden'));
    screenToShow.classList.remove('hidden');
}

// 4. Inyección Interactiva Dinámica de Preguntas
function loadQuestion() {
    const question = QUESTIONS_BANK[currentQuestionIndex];
    
    // Renderizado de progreso numérico y barra visual
    const progressPercent = ((currentQuestionIndex + 1) / QUESTIONS_BANK.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
    progressText.innerText = `Pregunta ${currentQuestionIndex + 1} de ${QUESTIONS_BANK.length}`;
    const isPhaseStart = currentQuestionIndex === 0 || QUESTIONS_BANK[currentQuestionIndex - 1].phase !== question.phase;
    if (isPhaseStart) {
        phaseTitleCard.classList.remove('hidden');
        phaseLabelElement.innerText = question.phase ? `Fase ${question.phase}` : '';
        phaseTitleTextElement.innerText = question.phaseTitle || '';
        phaseIconElement.innerText = PHASE_ICONS[question.phase] || '🔷';
    } else {
        phaseTitleCard.classList.add('hidden');
    }
    
    questionTextElement.innerText = question.text;
    questionStartTime = Date.now();
    currentQuestion = question; // referencia global para swipe handlers
    renderOptionPair();
    startTimerForQuestion(question);
}

function renderOptionPair() {
    if (!currentQuestion || !swipeCardsContainer) return;
    swipeCardsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, idx) => {
        const label = currentQuestion.type === 'espejo_control'
            ? `${option.value}.`
            : String.fromCharCode(65 + idx);
        const card = document.createElement('div');
        card.className = 'swipe-card';
        card.dataset.optIndex = idx;
        card.innerHTML = `<p><strong>${label}</strong> ${option.text}</p>`;
        card.addEventListener('click', () => {
            swipeCardsContainer.querySelectorAll('.swipe-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            showToast('Opción seleccionada');
            setTimeout(() => handleAnswer(currentQuestion, option), 180);
        });
        swipeCardsContainer.appendChild(card);
    });
}

function handleAnswer(question, option) {
    // A) Guardar valores si la pregunta pertenece al bloque de consistencia
    if (question.type === "espejo_control") {
        mirrorAnswers[`p${question.id}`] = option.value;
    }

    // B) Sumar puntuaciones ponderadas por el multiplicador de impacto
    const scores = option.scores;
    for (const profile in scores) {
        if (userScores.hasOwnProperty(profile)) {
            userScores[profile] += scores[profile] * question.multiplier;
        }
    }
    
    // C) Transición y avance de flujo
    stopTimer();
    const elapsedSeconds = questionStartTime ? Math.round((Date.now() - questionStartTime) / 1000) : TIMER_DURATION;
    if (question.timed && elapsedSeconds <= 12) {
        awardBadge('fastThinker');
    }
    currentQuestionIndex++;
    // If we've reached the midpoint, show milestone instead of immediately loading next
    const midpointIndex = Math.ceil(QUESTIONS_BANK.length / 2);
    if (currentQuestionIndex === midpointIndex && currentQuestionIndex < QUESTIONS_BANK.length) {
        showMidpoint();
    } else if (currentQuestionIndex < QUESTIONS_BANK.length) {
        loadQuestion();
    } else {
        processAndRenderAnalytics();
    }
}

// 5. Motor Psicométrico: Computación de Fórmulas e Índices
function processAndRenderAnalytics() {
    progressBar.style.width = "100%";
    
    // --- CÁLCULO 1: ARQUETIPO PREDOMINANTE ---
    const topProfile = ScoreUtils.getTopProfile(userScores);
    const content = ARCHETYPES_CONTENT[topProfile] || ARCHETYPES_CONTENT["mediador"];

    // --- CÁLCULO 2: CONFLICT RESOLUTION INDEX (CRI) ---
    const cri = ScoreUtils.calculateCri(userScores, QUESTIONS_BANK);

    // --- CÁLCULO 3: CONTROL DE COHERENCIA (CONSISTENCY SCORE) ---
    const consistency = ScoreUtils.calculateConsistency(mirrorAnswers);

    // --- INYECCIÓN EN EL DOM DEL DASHBOARD ---
    document.getElementById('profile-output').innerText = content.title.toUpperCase();
    document.getElementById('cri-val').innerText = `${cri}/100`;
    document.getElementById('consistency-val').innerText = `${consistency}%`;
    document.getElementById('cv-paragraph').innerText = content.cvParagraph;
    document.getElementById('result-profile-image').src = content.profileMatchImage;
    document.getElementById('result-profile-image').alt = content.profileMatchAlt || `Imagen de perfil ${content.title}`;
    document.getElementById('profile-match-quote').innerText = content.profileMatchQuote;
    document.getElementById('profile-match-caption').innerText = content.profileMatchCaption;

    // Inyección dinámica de etiquetas de habilidades blandas (Soft Skills)
    const tagsContainer = document.getElementById('skills-tags-container');
    tagsContainer.innerHTML = '';
    content.skills.forEach(skill => {
        const span = document.createElement('span');
        span.classList.add('tag');
        span.innerText = skill;
        tagsContainer.appendChild(span);
    });

    // Control visual de Alerta de Inconsistencia (Mecanismo Antifraude)
    const alertBox = document.getElementById('coherence-alert');
    if (consistency < 40) {
        alertBox.classList.remove('hidden');
    } else {
        alertBox.classList.add('hidden');
    }

    // Configurar el botón de copia al portapapeles para LinkedIn / CV
    const btnCopy = document.getElementById('btn-copy-cv');
    btnCopy.onclick = () => {
        const textToCopy = `Perfil Profesional: ${content.title}\n\nHabilidades Clave:\n${content.skills.join(', ')}\n\nExtracto Profesional:\n${content.cvParagraph}`;
        navigator.clipboard.writeText(textToCopy).then(() => {
            btnCopy.innerText = "¡Copiado con éxito!";
            setTimeout(() => { btnCopy.innerText = "Copiar Habilidades para CV"; }, 2000);
        });
    };

    awardResultBadges(cri, consistency);
    showScreen(screens.results);
}

function showToast(text) {
    if (!toastEl) {
        toastEl = document.createElement('div');
        toastEl.className = 'toast-feedback';
        document.body.appendChild(toastEl);
    }
    toastEl.innerText = text;
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 900);
}

function showMidpoint() {
    if (!midpointEl) return;
    midpointEl.classList.remove('hidden');
}

function hideMidpoint() {
    if (!midpointEl) return;
    midpointEl.classList.add('hidden');
}

function resetTest() {
    currentQuestionIndex = 0;
    mirrorAnswers = { p27: 0, p28: 0, p29: 0, p30: 0, p31: 0, p32: 0, p33: 0, p34: 0, p35: 0, p36: 0, p37: 0, p38: 0 };
    for (const profile in userScores) { userScores[profile] = 0; }
    showScreen(screens.landing);
}

// 6. Asignación Estructurada de Eventos
btnToOnboarding.addEventListener('click', () => showScreen(screens.onboarding));
btnToIntro.addEventListener('click', () => showScreen(screens.introTest));
btnStartQuiz.addEventListener('click', () => {
    showScreen(screens.quiz);
    loadQuestion();
});
btnRestart.addEventListener('click', resetTest);

let touchStartX = 0;
if (swipeCardsContainer) {
    swipeCardsContainer.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; });
    swipeCardsContainer.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) < 50) return;
        selectBySwipe(dx > 0 ? 'right' : 'left');
    });
    swipeCardsContainer.addEventListener('mousedown', (e) => { touchStartX = e.clientX; });
    swipeCardsContainer.addEventListener('mouseup', (e) => {
        const dx = e.clientX - touchStartX;
        if (Math.abs(dx) < 60) return;
        selectBySwipe(dx > 0 ? 'right' : 'left');
    });
}

function selectBySwipe(direction) {
    if (!currentQuestion || !swipeCardsContainer) return;
    const cards = swipeCardsContainer.querySelectorAll('.swipe-card');
    if (cards.length === 0) return;
    const selectedIndex = direction === 'right' ? 0 : cards.length - 1;
    const card = cards[selectedIndex];
    if (card) card.click();
}

// Timer controls for timed microinteractions
const timerOverlay = document.getElementById('timer-overlay');
const timerBar = document.getElementById('timer-bar');
const timerText = document.getElementById('timer-text');

function startTimerForQuestion(question) {
    stopTimer();
    const shouldTime = question.timed === true;
    if (!shouldTime) return;

    timerRemaining = TIMER_DURATION;
    if (timerOverlay) timerOverlay.classList.remove('hidden');
    updateTimerUI();
    timerInterval = setInterval(() => {
        timerRemaining -= 1;
        updateTimerUI();
        if (timerRemaining <= 0) onTimerTimeout(question);
    }, 1000);
}

function updateTimerUI() {
    if (!timerBar || !timerText) return;
    const pct = Math.max(0, (timerRemaining / TIMER_DURATION) * 100);
    timerBar.style.width = `${pct}%`;
    timerText.innerText = `${timerRemaining}s`;
}

function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    if (timerOverlay) timerOverlay.classList.add('hidden');
}

function onTimerTimeout(question) {
    stopTimer();
    showToast('Tiempo agotado — avanzando');
    // Record a neutral/no-score answer and advance
    const neutralOption = { text: '(sin respuesta)', scores: {}, value: 3 };
    handleAnswer(question, neutralOption);
}

// Badges: persistence and rendering
function getBadges() {
    try {
        const raw = localStorage.getItem(BADGES_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
}
function saveBadges(badges) { localStorage.setItem(BADGES_KEY, JSON.stringify(badges)); }
function awardBadge(id) {
    const definition = BADGE_DEFINITIONS[id];
    if (!definition) return;
    const badges = getBadges();
    if (badges.find(b => b.id === id)) return;
    badges.push({ id, awardedAt: Date.now() });
    saveBadges(badges);
    renderBadges();
    renderBadgeSummary();
    showBadgeHighlight(definition);
    showToast(`Insignia desbloqueada: ${definition.title}`);
}
function renderBadges() {
    const container = document.getElementById('badges-container');
    if (!container) return;
    const badges = getBadges();
    container.innerHTML = '';
    badges.forEach(b => {
        const definition = BADGE_DEFINITIONS[b.id] || { icon: '🏅', title: b.id, desc: '' };
        const card = document.createElement('div');
        card.className = 'badge-item';
        card.dataset.icon = definition.icon;
        const meta = document.createElement('div');
        meta.className = 'badge-meta';
        const title = document.createElement('div');
        title.className = 'badge-title';
        title.innerText = definition.title;
        const desc = document.createElement('div');
        desc.className = 'badge-desc';
        desc.innerText = definition.desc;
        meta.appendChild(title);
        meta.appendChild(desc);
        card.appendChild(meta);
        container.appendChild(card);
    });
    renderBadgeSummary();
}
function renderBadgeSummary() {
    const countEl = document.getElementById('badge-count');
    const badges = getBadges();
    if (!countEl) return;
    countEl.innerText = `${badges.length} insignia${badges.length === 1 ? '' : 's'}`;
}
function awardResultBadges(cri, consistency) {
    if (cri >= 75) {
        awardBadge('conflictResolver');
    }
    if (consistency >= 80) {
        awardBadge('consistencyMaster');
    }
}
function showBadgeHighlight(definition) {
    if (!badgeHighlightEl || !definition) return;
    badgeHighlightEl.innerText = `${definition.icon} ${definition.title} — ${definition.desc}`;
    badgeHighlightEl.classList.remove('hidden');
    setTimeout(() => badgeHighlightEl.classList.add('hidden'), 4200);
}

// Award midpoint badge when midpoint modal shows
function showMidpoint() {
    if (!midpointEl) return;
    midpointEl.classList.remove('hidden');
    awardBadge('midpoint');
}

function hideMidpoint() {
    if (!midpointEl) return;
    midpointEl.classList.add('hidden');
}

if (btnMidContinue) {
    btnMidContinue.addEventListener('click', () => {
        hideMidpoint();
        loadQuestion();
    });
}

// Render any existing badges on load
renderBadges();