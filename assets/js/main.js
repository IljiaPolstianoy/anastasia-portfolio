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

const vd = document.getElementById('video-dialog');
document.getElementById('watch').onclick = () => {
    vd.showModal();
    vd.querySelector("video").play().catch(() => {
    });
};
document.getElementById('video-close').onclick = () => vd.close();
vd.addEventListener('close', () => vd.querySelector('video').pause());
const owTrailerDialog = document.getElementById('ow-trailer-dialog');
const owTrailerVideo = owTrailerDialog.querySelector('video');
document.getElementById('ow-trailer-open').onclick = () => {
    owTrailerDialog.showModal();
    owTrailerVideo.play().catch(() => {
    });
};
document.getElementById('ow-trailer-close').onclick = () => owTrailerDialog.close();
owTrailerDialog.addEventListener('close', () => owTrailerVideo.pause());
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


(() => {
    const dialog = document.getElementById('case-dialog');
    let saved = null;

    function sync() {
        if (dialog.open && !saved) {
            const b = document.body, y = window.scrollY, x = window.scrollX;
            saved = {
                y,
                x,
                position: b.style.position,
                top: b.style.top,
                left: b.style.left,
                width: b.style.width,
                overflow: b.style.overflow
            };
            Object.assign(b.style, {
                position: 'fixed',
                top: `-${y}px`,
                left: `-${x}px`,
                width: '100%',
                overflow: 'hidden'
            });
        } else if (!dialog.open && saved) {
            const {y, x, ...styles} = saved;
            saved = null;
            Object.assign(document.body.style, styles);
            window.scrollTo({top: y, left: x, behavior: 'instant'});
        }
    }

    new MutationObserver(sync).observe(dialog, {attributes: true, attributeFilter: ['open']});
    dialog.addEventListener('close', sync);
    sync();
})();
