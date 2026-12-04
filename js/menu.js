// Кнопка ☰ на вузьких екранах
document.documentElement.classList.add('js');
const btn = document.querySelector('.menu-btn');
const header = document.querySelector('header');
btn.addEventListener('click', () => {
    const open = header.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? '✕ Закрити' : '☰ Меню';
});
