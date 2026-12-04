// Авторські інтерактивні матеріали: візуалізатор, тренажер, тест
const $ = id => document.getElementById(id);
const fmt = x => x.toFixed(2).replace('.', ',');
const power = (m, dt, h) => m * 3.5 * dt / (h * 3600);
const say = (el, ok, text) => { el.className = ok ? 'ok' : 'bad'; el.textContent = text; };

function draw() {
    document.querySelectorAll('#viz input').forEach(i => i.parentElement.querySelector('b').textContent = i.value);
    const p = power(+$('m').value, +$('dt').value, +$('h').value);
    $('p').textContent = fmt(p) + ' кВт';
    $('bar').style.width = Math.min(100, p * 10) + '%';
    say($('verdict'), p <= 5, p <= 5 ? 'Установки 5 кВт достатньо (спрощена модель).' : 'Установки 5 кВт недостатньо.');
}
document.querySelectorAll('#viz input').forEach(i => i.addEventListener('input', draw));
draw();

let answer;
function newTask() {
    const r = (a, b, s) => a + s * Math.floor(Math.random() * ((b - a) / s + 1));
    const m = r(500, 4000, 100), dt = r(5, 25, 1), h = r(3, 12, 1);
    answer = power(m, dt, h);
    $('task').textContent = `Продукт масою ${m} кг (c = 3,5 кДж/(кг·К)) треба охолодити на ${dt} °C за ${h} год. Яка потрібна потужність?`;
    $('ans').value = ''; $('fb').textContent = '';
}
$('check').addEventListener('click', () => {
    const v = parseFloat($('ans').value.replace(',', '.'));
    const ok = Math.abs(v - answer) <= 0.02;
    say($('fb'), ok, ok ? 'Правильно!' : 'Ще ні. Перевірте: P = m·c·Δt / (τ·3600).');
});
$('next').addEventListener('click', newTask);
newTask();

// [питання, варіанти, номер правильного]
const questions = [
    ['З якого знака починається формула в електронній таблиці?', ['#', '=', '@'], 1],
    ['Яке посилання є абсолютним?', ['B2', '$B$2', 'B:2'], 1],
    ['Як обчислити теплоту охолодження?', ['Q = m·c·(t₁ − t₂)', 'Q = m / c', 'Q = m + c + t'], 0],
    ['Скільки секунд у 2 годинах?', ['120', '3600', '7200'], 2],
    ['Що показує холодильний коефіцієнт ε?', ['Q₀ / N', 'N / Q₀', 'Q₀ + N'], 0],
    ['Яка функція перевіряє умову?', ['SUM', 'IF', 'MAX'], 1],
    ['Що зручно використати для залежності потужності від часу?', ['Графік', 'Перевірку орфографії', 'Нумерацію сторінок'], 0],
    ['Що робити, якщо з комп’ютера йде дим?', ['Залити водою', 'Продовжити роботу', 'Припинити роботу й повідомити викладача'], 2]
];
const quiz = $('quiz');
quiz.innerHTML = questions.map(([q, options], i) =>
    `<fieldset><legend>${i + 1}. ${q}</legend>` +
    options.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('') +
    '</fieldset>').join('') + '<button type="submit">Показати результат</button> <button type="reset">Спочатку</button><p id="score" aria-live="polite"></p>';
quiz.addEventListener('submit', e => {
    e.preventDefault();
    const wrong = [];
    questions.forEach((q, i) => {
        const chosen = quiz.querySelector(`input[name=q${i}]:checked`);
        if (!chosen || +chosen.value !== q[2]) wrong.push(i + 1);
    });
    const right = questions.length - wrong.length;
    say($('score'), right >= 6, `Правильно: ${right} з ${questions.length}.` + (wrong.length ? ` Повторіть питання: ${wrong.join(', ')}.` : ''));
});
quiz.addEventListener('reset', () => $('score').textContent = '');
