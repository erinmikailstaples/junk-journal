(() => {
    // The intro is on; ?intro=1 forces it for previews and tests even when it would normally be skipped.

    const ENABLED = true;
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
