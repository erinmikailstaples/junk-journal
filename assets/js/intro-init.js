(() => {
    // Feature flag: the click-driven intro is built across several PRs and is switched on in the opening-transition ticket.
    // Append ?intro=1 to force it for previews and tests.
    const ENABLED = false;
    const root = document.documentElement;
    try {
        const forced = /[?&]intro=1(?:&|$)/.test(location.search);
        if (!ENABLED && !forced) return;
        if (location.pathname !== '/') return;
        if (!forced) {
            if (location.hash) return;
            if (root.dataset.mode === 'plain') return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            if (sessionStorage.getItem('ems-intro-seen') === '1') return;
        }
        root.dataset.introState = 'desk';
    } catch {
        // Storage can be unavailable in private or restricted browsing; skip the intro.
    }
})();
