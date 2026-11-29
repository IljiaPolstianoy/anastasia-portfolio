(function () {
    const btn = document.getElementById('reveal-email');
    const panel = document.getElementById('contact-email-address');
    if (!btn || !panel) return;
    btn.addEventListener('click', function () {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
    });
})();
