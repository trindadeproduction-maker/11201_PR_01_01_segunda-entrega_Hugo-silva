// =========================================
// NEXUS UI CORE LAYER
// =========================================

const ENABLE_SKIP = true;

window.__onSkipTest =
    window.__onSkipTest ||
    function () {
        console.warn('[SkipTest] handler not implemented');
    };

const Ui = {
    speedWarningEl: null,

    // =========================================
    // SPEED WARNING
    // =========================================

    renderSpeedWarningFooter(container, state = {}) {
        try {
            const root =
                typeof container === 'string'
                    ? document.querySelector(container)
                    : container;

            if (!root) return;

            this.clearSpeedWarning();

            const {
                isTooFast = false,
                elapsedMs = 0,
                minRequiredMs = 3000,
                severity = 'none'
            } = state;

            if (!isTooFast) return;

            console.warn(
                `[Speed Warning] ${elapsedMs}ms (min ${minRequiredMs}ms)`
            );

            const footer = document.createElement('div');

            footer.id = 'speed-warning-footer';
            footer.setAttribute('role', 'alert');

            const isWarning = severity === 'warning';

            footer.innerHTML = `
                <div style="
                    margin-top:12px;
                    padding:10px 12px;
                    border-radius:8px;
                    font-size:13px;
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    background:${isWarning ? '#fff3cd' : '#f8d7da'};
                    color:${isWarning ? '#856404' : '#721c24'};
                    border:1px solid ${isWarning ? '#ffeeba' : '#f5c6cb'};
                ">
                    <span>
                        vas muy rapido
                    </span>
                    <small>
                        ${Math.round(elapsedMs)}ms
                    </small>
                </div>
            `;

            const target =
                root.querySelector?.('#questionSpeedFooter') ||
                document.getElementById('questionSpeedFooter') ||
                root;

            target.innerHTML = '';
            target.appendChild(footer);

            this.speedWarningEl = footer;
        } catch (err) {
            console.warn('[Ui.renderSpeedWarningFooter]', err);
        }
    },

    clearSpeedWarning() {
        try {
            this.speedWarningEl?.remove();
            this.speedWarningEl = null;

            document
                .getElementById('speed-warning-footer')
                ?.remove();
        } catch (err) {
            console.warn('[Ui.clearSpeedWarning]', err);
        }
    },

    // =========================================
    // HASH
    // =========================================

    setHash(screen) {
        if (!screen) return;

        try {
            history.replaceState(
                null,
                '',
                `#${screen}`
            );
        } catch {
            window.location.hash = `#${screen}`;
        }
    },

    // =========================================
    // ACCESSIBILITY
    // =========================================

    announce(message) {
        if (!message) return;

        try {
            let live =
                document.getElementById(
                    'aria-live-region'
                );

            if (!live) {
                live = document.createElement('div');

                live.id = 'aria-live-region';

                live.setAttribute(
                    'aria-live',
                    'polite'
                );

                live.setAttribute(
                    'aria-atomic',
                    'true'
                );

                Object.assign(live.style, {
                    position: 'absolute',
                    left: '-9999px',
                    width: '1px',
                    height: '1px',
                    overflow: 'hidden'
                });

                document.body.appendChild(live);
            }

            live.textContent = '';

            setTimeout(() => {
                live.textContent = message;
            }, 30);

        } catch (err) {
            console.warn('[Ui.announce]', err);
        }
    },

    // =========================================
    // FOCUS
    // =========================================

    focusFirst(container) {
        try {
            const root =
                typeof container === 'string'
                    ? document.querySelector(container)
                    : container;

            if (!root) return;

            const focusEl = root.querySelector(
                'h1,h2,button,a,input,select,textarea,[tabindex]:not([tabindex="-1"])'
            );

            if (!focusEl) return;

            const hadTabIndex =
                focusEl.hasAttribute('tabindex');

            const previous =
                focusEl.getAttribute('tabindex');

            if (!hadTabIndex) {
                focusEl.setAttribute(
                    'tabindex',
                    '-1'
                );
            }

            focusEl.focus({
                preventScroll: true
            });

            if (!hadTabIndex) {
                focusEl.addEventListener(
                    'blur',
                    () => {
                        focusEl.removeAttribute(
                            'tabindex'
                        );
                    },
                    { once: true }
                );
            } else {
                focusEl.setAttribute(
                    'tabindex',
                    previous
                );
            }
        } catch (err) {
            console.warn('[Ui.focusFirst]', err);
        }
    },

    // =========================================
    // DEV SKIP BUTTON
    // =========================================

    renderSkipButton(container, screenName) {
        try {
            if (!ENABLE_SKIP) return;

            if (
                !this.shouldShowSkipButton(
                    screenName
                )
            ) {
                return;
            }

            const root =
                typeof container === 'string'
                    ? document.querySelector(container)
                    : container;

            if (!root) return;

            document
                .getElementById('skip-test')
                ?.remove();

            const button =
                document.createElement('button');

            button.id = 'skip-test';

            button.type = 'button';

            button.textContent =
                '⚡ Saltar al resultado';

            button.className =
                'btn btn-secondary';

            button.style.marginTop = '16px';

            button.addEventListener('click', () => {
                window.__onSkipTest();
            });

            root.appendChild(button);
        } catch (err) {
            console.error(
                '[Ui.renderSkipButton]',
                err
            );
        }
    },

    shouldShowSkipButton(screenName) {
        return (
            ENABLE_SKIP &&
            screenName === 'test-selector'
        );
    },

    // =========================================
    // SCREEN EVENTS
    // =========================================

    onScreenChange(screenName, container) {
        try {
            this.setHash(screenName);

            this.focusFirst(container);

            this.renderSkipButton(
                container,
                screenName
            );
        } catch (err) {
            console.warn(
                '[Ui.onScreenChange]',
                err
            );
        }
    }
};

window.Ui = Ui;
window.ENABLE_SKIP = ENABLE_SKIP;
