(() => {
    const dialog = document.getElementById('ow-project-dialog');
    const content = document.getElementById('ow-project-content');
    const triggers = [...document.querySelectorAll('#one-wheel-case [data-ow]')];
    const closeButton = dialog.querySelector('.ow-modalbar button');
    let loaded = false;
    let previousFocus = null;
    let savedScroll = null;

    const assetUrl = path => new URL(`projects/one-wheel/${path}`, document.baseURI).href;

    async function loadProject() {
        if (loaded) return;
        const html = await fetch(assetUrl('index.html')).then(response => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.text();
        });
        const source = new DOMParser().parseFromString(html, 'text/html');
        const css = await fetch(assetUrl('assets/css/styles.css')).then(response => response.text());
        const style = document.createElement('style');
        style.textContent = `@scope (#ow-project-content) { ${css} }`;
        document.head.append(style);
        content.replaceChildren(...[...source.body.children].filter(node => node.tagName !== 'SCRIPT'));
        content.querySelectorAll('[src], [href]').forEach(node => {
            ['src', 'href'].forEach(attribute => {
                const value = node.getAttribute(attribute);
                if (value && !value.startsWith('#') && !/^(https?:|mailto:|data:)/i.test(value)) {
                    node.setAttribute(attribute, assetUrl(value));
                }
            });
        });
        content.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
            const target = content.querySelector(link.getAttribute('href'));
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({behavior: 'smooth', block: 'start'});
            history.replaceState(null, '', link.getAttribute('href'));
        }));
        const script = document.createElement('script');
        script.src = assetUrl('assets/js/main.js');
        script.onload = () => content.querySelector('#oneWheelTrailer')?.setAttribute('src', assetUrl('assets/videos/one-wheel-trailer.mp4'));
        content.append(script);
        loaded = true;
        content.setAttribute('aria-busy', 'false');
    }

    function lockPage() {
        savedScroll = {y: window.scrollY, x: window.scrollX, overflow: document.body.style.overflow};
        document.body.style.overflow = 'hidden';
    }

    function restorePage() {
        if (!savedScroll) return;
        const {y, x, overflow} = savedScroll;
        savedScroll = null;
        document.body.style.overflow = overflow;
        window.scrollTo({top: y, left: x, behavior: 'instant'});
    }

    async function openProject(button) {
        previousFocus = button;
        lockPage();
        if (!dialog.open) dialog.showModal();
        await loadProject();
        const target = button.dataset.ow;
        const section = target && content.querySelector(`#${CSS.escape(target)}`);
        if (section) section.scrollIntoView({block: 'start'});
        closeButton.focus();
    }

    triggers.forEach(button => button.addEventListener('click', () => openProject(button)));
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
        content.querySelectorAll('video').forEach(video => video.pause());
        restorePage();
        previousFocus?.focus();
    });
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('cancel', event => {
        event.preventDefault();
        dialog.close();
    });
})();
