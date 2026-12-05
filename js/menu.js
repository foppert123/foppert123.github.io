// Кнопка ☰ на вузьких екранах
document.documentElement.classList.add('js');
const btn = document.querySelector('.menu-btn');
const header = document.querySelector('header');
btn.addEventListener('click', () => {
    const open = header.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? '✕ Закрити' : '☰ Меню';
});

// Сніжинки на фоні
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const snow = document.createElement('div');
    snow.className = 'snow';
    snow.setAttribute('aria-hidden', 'true');
    const count = window.innerWidth < 600 ? 18 : 40;
    for (let i = 0; i < count; i++) {
        const flake = document.createElement('span');
        flake.textContent = '❄';
        const time = 10 + Math.random() * 14;
        flake.style.left = Math.random() * 100 + '%';
        flake.style.fontSize = 10 + Math.random() * 16 + 'px';
        flake.style.opacity = 0.35 + Math.random() * 0.5;
        flake.style.animationDuration = time + 's';
        flake.style.animationDelay = -Math.random() * time + 's';
        flake.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
        snow.appendChild(flake);
    }
    document.body.appendChild(snow);
}
