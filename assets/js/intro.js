(() => {
    const root = document.documentElement;
    const intro = document.querySelector('[data-intro]');
    if (!intro) {
        delete root.dataset.introState;
        return;
    }

    const shell = document.querySelector('.desk');
    const main = document.getElementById('site-main');
    // Keep in sync with the opening animation in intro.css; reduced motion opens instantly.
    const OPENING_MS = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900;
    let timer = 0;
    document.body.prepend(intro);

    function remember() {
        try {
            sessionStorage.setItem('ems-intro-seen', '1');
        } catch {
            // Storage can be unavailable in private or restricted browsing.
        }
    }

    function set(state) {
        root.dataset.introState = state;
        intro.hidden = state === 'open';
        if (shell) shell.inert = state !== 'open';
    }

    function finish() {
        clearTimeout(timer);
        set('open');
        window.scrollTo(0, 0);
        main?.focus({ preventScroll: true });
    }

    function open() {
        remember();
        if (root.dataset.introState !== 'desk') return;
        set('opening');
        if (OPENING_MS > 0) timer = setTimeout(finish, OPENING_MS);
        else finish();
    }

    function enter() {
        remember();
        finish();
    }

    function backToDesk() {
        clearTimeout(timer);
        set('desk');
        intro.scrollTop = 0;
        intro.querySelector('[data-intro-open]')?.focus({ preventScroll: true });
    }

    intro.querySelectorAll('[data-intro-open]').forEach(el => el.addEventListener('click', open));
    intro.querySelectorAll('[data-intro-skip], [data-intro-direct]').forEach(el => el.addEventListener('click', enter));
    document.querySelectorAll('[data-intro-back]').forEach(el => el.addEventListener('click', event => {
        event.preventDefault();
        backToDesk();
    }));
    new MutationObserver(() => {
        if (root.dataset.mode === 'plain' && root.dataset.introState !== 'open') enter();
    }).observe(root, { attributes: true, attributeFilter: ['data-mode'] });

    set(root.dataset.introState === 'desk' ? 'desk' : 'open');
})();
