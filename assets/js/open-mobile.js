(() => {
    // Sit on the gingham desk above the notebook frame rather than inside it.
    const bar = document.querySelector('[data-open-bar]');
    if (bar) document.querySelector('.journal')?.before(bar);
    const jumps = document.querySelectorAll('[data-open-jump]');
    jumps.forEach(link => link.addEventListener('click', event => {
        const target = document.getElementById(link.dataset.openJump);
        if (!target) return;
        event.preventDefault();
        history.replaceState(null, '', `#${target.id}`);
        const heading = target.querySelector('h1, h2');
        target.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        if (heading) {
            heading.setAttribute('tabindex', '-1');
            heading.focus({ preventScroll: true });
        }
    }));
})();
