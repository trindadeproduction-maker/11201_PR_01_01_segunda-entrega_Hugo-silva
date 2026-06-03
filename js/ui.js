// UI helpers: rendering small utilities, accessibility helpers and hash management
const Ui = {
    setHash(screen) {
        try {
            if (screen && window && window.location) {
                window.location.hash = `#${screen}`;
            }
        } catch (e) {}
    },

    announce(message) {
        try {
            let live = document.getElementById('aria-live-region');
            if (!live) {
                live = document.createElement('div');
                live.id = 'aria-live-region';
                live.setAttribute('aria-live', 'polite');
                live.setAttribute('aria-atomic', 'true');
                live.style.position = 'absolute';
                live.style.left = '-9999px';
                document.body.appendChild(live);
            }
            live.textContent = message;
        } catch (e) {}
    },

    focusFirst(container) {
        try {
            const root = typeof container === 'string' ? document.querySelector(container) : container;
            if (!root) return;
            const focusEl = root.querySelector('h1, h2, button, a, [tabindex]');
            if (focusEl) {
                if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1');
                focusEl.focus();
            }
        } catch (e) {}
    }
};

// expose globally for legacy script usage
window.Ui = Ui;
