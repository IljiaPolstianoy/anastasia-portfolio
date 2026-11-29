(() => {
    const d = document.getElementById('ow-project-dialog'), f = d.querySelector('iframe');
    const url = 'projects/one-wheel/index.html';
    document.querySelectorAll('#one-wheel-case [data-ow]').forEach(b => b.addEventListener('click', () => {
        f.src = url + (b.dataset.ow ? '#' + b.dataset.ow : '');
        d.showModal();
    }));
    d.addEventListener('click', e => {
        if (e.target === d) {
            const r = d.getBoundingClientRect();
            if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
        }
    });
})();
document.getElementById('ow-project-dialog').addEventListener('close', e => {
    e.target.querySelector('iframe').contentDocument?.querySelectorAll('video').forEach(video => video.pause());
});
(() => {
    const f = document.querySelector('#ow-project-dialog iframe');
    f.addEventListener('load', () => {
        try {
            const w = f.contentWindow, doc = f.contentDocument, id = w.location.hash.slice(1);
            if (!['strategy', 'metrics'].includes(id)) return;
            const el = doc.getElementById(id);
            if (!el) return;
            const nav = doc.querySelector('.nav');
            const st = doc.createElement('style');
            st.textContent = '#' + id + '{padding-top:22px!important;padding-bottom:22px!important} #' + id + ' .section-head{margin-bottom:14px!important} #' + id + ' .reveal{opacity:1!important;transform:none!important}';
            doc.head.appendChild(st);

            function fit() {
                el.style.removeProperty('zoom');
                const top = nav ? nav.getBoundingClientRect().height : 0;
                const available = w.innerHeight - top - 12;
                if (w.innerWidth >= 760 && available > 0) {
                    const h = el.getBoundingClientRect().height;
                    if (h > available) el.style.zoom = String(Math.min(1, available / h));
                }
                const y = el.getBoundingClientRect().top + w.scrollY - top;
                w.scrollTo({top: Math.max(0, y), behavior: 'instant'});
            }

            w.requestAnimationFrame(() => w.requestAnimationFrame(fit));
            doc.fonts?.ready.then(fit);
            w.addEventListener('resize', fit);
        } catch (e) {
            console.warn('Project view fit', e);
        }
    });
})();
(() => {
    const d = document.getElementById('ow-trailer-dialog');
    d.addEventListener('close', () => d.querySelector('video').pause());
    d.addEventListener('click', e => {
        if (e.target === d) {
            const r = d.getBoundingClientRect();
            if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close()
        }
    })
})();
