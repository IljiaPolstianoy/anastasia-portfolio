import {reviewNames} from './cases.js';

(() => {
    const modal = document.getElementById('review-modal'), image = document.getElementById('review-text-content'),
        close = document.getElementById('review-close');
    const sources = Array.from(document.querySelectorAll('.review-card')).map((_, i) =>
        document.querySelectorAll('.review-text-full')[i].textContent
            .replace(/\u00a0/g, ' ')
            .replace(/\s*\r?\n\s*/g, ' ')
            .replace(/[ \t]+/g, ' ')
            .trim());

    function hide() {
        if (modal.open) modal.close();
        modal.removeAttribute('open');
        image.textContent = '';
        window.homepageDialogScrollLock.unlock(modal);
    }

    document.addEventListener('click', e => {
        const btn = e.target.closest('[data-review]');
        if (btn) {
            e.preventDefault();
            const i = Number(btn.dataset.review);
            image.textContent = sources[i];
            document.getElementById('review-modal-title').textContent = reviewNames[i];
            window.homepageDialogScrollLock.lock(modal);
            if (typeof modal.showModal === 'function' && !modal.open) modal.showModal(); else modal.setAttribute('open', '');
            return;
        }
        if (e.target === close || close.contains(e.target) || e.target === modal) {
            e.preventDefault();
            hide();
        }
    });
    modal.addEventListener('cancel', e => {
        e.preventDefault();
        hide()
    });
})();
