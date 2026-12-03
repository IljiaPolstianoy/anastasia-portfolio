const cases = [["01", "Аква Черепашка", "Пост для рассылок и сторис", "Как лейка и стихи победили страх воды? Кейс «Аква Черепашка»", "Пост для многократной рассылки и сторис, который позволяет привлекать клиентов.", "Пост , который заказчик уже использует в коммуникации с гостями и планирует применять многократно в рассылках и сторис.", "- игровая механика («волшебный способ», лейка)\n- алгоритм из 4 шагов\n- стихотворный элемент коммуникации\n-мягкий призыв.", [0], "https://t.me/aqvacherepashka/732"], ["02", "AQUA BABY CLUB", "Пост для канала бассейна", "Как пост про сбор рисунков создал эмоции и вовлёк клиентов? Кейс «AQUA BABY CLUB»", "Пост для канала бассейна, который вовлекает семьи в жизнь клуба, создаёт тёплую атмосферу и превращает подписчиков в сообщество.", "Пост, который заказчик назвал «душевным и мотивирующим» и использован для реального вовлечения семей клуба в жизнь бассейна.", "· эмоциональный якорь (сравнение с днём рождения ребёнка)\n· игровая механика (конкурс рисунков с чёткими шагами)\n· возрастная адаптация (рисуют даже малыши — родители помогают)\n· простые темы для рисунков (брызги, тренер, автопортрет пловца)", [10], "https://t.me/AQUA_BABY_CLUB_LUBLINO/157"], ["03", "Автошкола РЕАЛ", "Пост для учеников автошколы", "Как пост про сцепление сэкономил ученикам деньги, а автошколе — репутацию? Кейс «Автошкола Реал»", "Пост для канала автошколы, который помогает ученикам избежать дорогих ошибок, формирует доверие к бренду и снижает риск поломок учебных машин.", "Пост с полезными правилами вождения, который заказчик назвал «очень полезным для нынешних и будущих учеников», что повышает доверие к автошколе и снижает риск поломок учебных автомобилей.", "· эмоциональный заголовок-триггер («Как не убить сцепление»)\n· формат «что нельзя → что можно» (5 привычек vs золотые правила)\n· конкретные цифры («экономия минимум 15 000 рублей», «светофор дольше 10 секунд»)", [12], ""]];
const shots = ["assets/images/image-01.jpg", "assets/images/image-02.jpg", "assets/images/image-03.jpg", "assets/images/image-04.jpg", "assets/images/image-05.jpg", "assets/images/image-06.jpg", "assets/images/image-07.jpg", "assets/images/image-08.jpg", "assets/images/image-09.jpg", "assets/images/image-10.jpg", "assets/images/image-11.jpg", "assets/images/image-12.jpg", "assets/images/image-13.jpg"];
const caseDialog = document.getElementById('case-dialog');
document.querySelectorAll('[data-case]').forEach(b => b.addEventListener('click', () => {
    const d = cases[Number(b.dataset.case)];
    document.getElementById('modal-brand').textContent = d[1];
    document.getElementById('modal-kind').textContent = d[2];
    document.getElementById('modal-title').textContent = d[3];
    document.getElementById('modal-desc').textContent = d[4];
    document.getElementById('modal-result').textContent = d[5];
    document.getElementById('modal-tools').textContent = d[6];
    const gallery = document.getElementById('gallery');
    gallery.replaceChildren();
    d[7].forEach(i => {
        const im = document.createElement('img');
        im.src = shots[i];
        im.alt = 'Материал проекта — скриншот ' + (i + 1);
        im.addEventListener('click', () => {
            document.getElementById('large-image').src = shots[i];
            window.homepageDialogScrollLock.lock(document.getElementById('lightbox'));
            document.getElementById('lightbox').showModal()
        });
        gallery.append(im)
    });
    const link = document.getElementById('modal-link');
    link.replaceChildren();
    if (d[8]) {
        const a = document.createElement('a');
        a.href = d[8];
        a.target = '_blank';
        a.rel = 'noopener';
        a.className = 'btn';
        a.textContent = 'Открыть опубликованный пост ↗';
        link.append(a)
    }
    window.homepageDialogScrollLock.lock(caseDialog);
    caseDialog.showModal();
}));
document.getElementById('case-close').onclick = () => caseDialog.close();
document.getElementById('lightbox-close').onclick = () => document.getElementById('lightbox').close();

const reviewScreens = ["assets/images/image-14.jpg", "assets/images/image-12.jpg", "assets/images/image-10.jpg"];
const reviewNames = ["Автошкола РЕАЛ", "AQUA BABY CLUB", "Аква Черепашка"];


export {reviewNames};
