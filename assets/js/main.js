import './cases.js';
import './reviews.js';
import './contact.js';

const skills = [['Анализ и структура', 'Разбираюсь в теме и превращаю сложную информацию в понятную последовательность тезисов.'], ['Экспертные тексты', 'Работаю с фактами и экспертными комментариями, чтобы материал помогал аудитории разобраться в вопросе.'], ['Вовлекающий контент', 'Создаю публикации с понятным призывом к участию, как в проекте ко дню рождения бассейна.']];
document.querySelectorAll('[data-skill]').forEach(b => b.onclick = () => {
    document.querySelectorAll('[data-skill]').forEach(x => x.classList.toggle('active', x === b));
    let s = skills[+b.dataset.skill];
    document.getElementById('skill-title').textContent = s[0];
    document.getElementById('skill-text').textContent = s[1]
});

(() => {
    const toggle = document.querySelector('.reference-menu-toggle');
    const menu = document.getElementById('reference-nav');
    if (!toggle || !menu) return;

    const setOpen = open => {
        menu.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    };

    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') setOpen(false);
    });
    window.matchMedia('(min-width: 761px)').addEventListener('change', () => setOpen(false));
})();

(() => {
    const activeDialogs = new Map();
    let savedPage = null;

    function lock(dialog) {
        if (activeDialogs.has(dialog)) return;
        activeDialogs.set(dialog, document.activeElement);
        if (savedPage) return;

        const body = document.body;
        savedPage = {
            x: window.scrollX,
            y: window.scrollY,
            position: body.style.position,
            top: body.style.top,
            left: body.style.left,
            width: body.style.width,
            paddingRight: body.style.paddingRight,
            overflow: body.style.overflow
        };
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        document.documentElement.classList.add('modal-scroll-locked');
        Object.assign(body.style, {
            position: 'fixed',
            top: `-${savedPage.y}px`,
            left: `-${savedPage.x}px`,
            width: '100%',
            overflow: 'hidden'
        });
        if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;
    }

    function unlock(dialog) {
        const focusTarget = activeDialogs.get(dialog);
        if (!activeDialogs.delete(dialog) || activeDialogs.size || !savedPage) return;

        const saved = savedPage;
        savedPage = null;
        focusTarget?.focus({preventScroll: true});
        document.documentElement.classList.remove('modal-scroll-locked');
        Object.assign(document.body.style, {
            position: saved.position,
            top: saved.top,
            left: saved.left,
            width: saved.width,
            paddingRight: saved.paddingRight,
            overflow: saved.overflow
        });
        window.scrollTo({top: saved.y, left: saved.x, behavior: 'instant'});
    }

    window.homepageDialogScrollLock = {lock, unlock};
})();

const vd = document.getElementById('video-dialog');
document.getElementById('watch').onclick = () => {
    window.homepageDialogScrollLock.lock(vd);
    vd.showModal();
    vd.querySelector("video").play().catch(() => {
    });
};
document.getElementById('video-close').onclick = () => vd.close();
vd.addEventListener('close', () => {
    vd.querySelector('video').pause();
    window.homepageDialogScrollLock.unlock(vd);
});
const owTrailerDialog = document.getElementById('ow-trailer-dialog');
const owTrailerVideo = owTrailerDialog.querySelector('video');
document.getElementById('ow-trailer-open').onclick = () => {
    window.homepageDialogScrollLock.lock(owTrailerDialog);
    owTrailerDialog.showModal();
    owTrailerVideo.play().catch(() => {
    });
};
document.getElementById('ow-trailer-close').onclick = () => owTrailerDialog.close();
owTrailerDialog.addEventListener('close', () => {
    owTrailerVideo.pause();
    window.homepageDialogScrollLock.unlock(owTrailerDialog);
});
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => {
    if (e.target === d) d.close()
}));
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target)
        }
    }), {threshold: .07});
    document.querySelectorAll('.reveal').forEach(x => io.observe(x))
} else document.querySelectorAll('.reveal').forEach(x => x.classList.add('visible'));


document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('close', () => window.homepageDialogScrollLock.unlock(dialog));
});
