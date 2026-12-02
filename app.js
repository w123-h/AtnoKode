// Данные квеста (встроены для удобства)
const data = {
    peoples: [
        { id: 1, name: "Удмурты", short: "Коренной народ Удмуртии.", full: "Удмурты — коренной народ Удмуртии. Их традиционный струнный щипковый инструмент — крезь (гусли). Праздник окончания полевых работ — гырон быдтон. Проводник квеста — подросток Элик." },
        { id: 2, name: "Русские", short: "Живут повсеместно.", full: "Русские проживают в Удмуртии повсеместно. Символ народной культуры — гармонь, она часто звучит на праздниках." },
        { id: 3, name: "Татары", short: "Второй по численности народ.", full: "Татары — второй по численности народ Удмуртии. Их праздник плуга — сабантуй, его отмечают после посевных работ." },
        { id: 4, name: "Марийцы", short: "Живут на юге республики.", full: "Марийцы живут на юге Удмуртии. Для их культуры важны песни, обряды и почитание природы." }
    ],
    quiz: [
        { q: "Крезь — традиционный удмуртский инструмент. К какому типу он относится?", a: ["Ударный", "Духовой", "Струнный щипковый (гусли)", "Смычковый"], correct: 2 },
        { q: "Что обозначает удмуртский праздник «Гырон быдтон»?", a: ["Праздник плуга у татар", "Окончание полевых работ", "Русская масленица", "День города"], correct: 1 },
        { q: "Какой народ, кроме русских и удмуртов, — один из самых крупных в Удмуртии?", a: ["Марийцы", "Татары", "Чуваши", "Казахи"], correct: 1 },
        { q: "Какой инструмент часто звучит на русских народных праздниках?", a: ["Курай", "Крезь", "Гармонь", "Варган"], correct: 2 },
        { q: "Что важно для марийской культурной традиции?", a: ["Только кино", "Песни, обряды и почитание природы", "Только спорт", "Только фотография"], correct: 1 }
    ],
    openQuestions: [
        { q: "Назови коренной народ Удмуртии.", a: "удмурты" },
        { q: "Как называется струнный щипковый инструмент удмуртов?", a: "крезь" },
        { q: "Как именуется татарский праздник плуга?", a: "сабантуй" },
        { q: "В какой части Удмуртии живут марийцы?", a: "на юге" },
        { q: "Как зовут подростка-проводника квеста?", a: "элик" }
    ],
    game: {
        sentences: [
            { text: "Традиционный удмуртский инструмент называется", answer: "крезь" },
            { text: "Русские народные праздники не обходятся без", answer: "гармонь" },
            { text: "Татарский праздник плуга — это", answer: "сабантуй" }
        ],
        blocks: ["крезь", "гармонь", "сабантуй", "балалайка"]
    }
};

// --- Результаты: тест — 1 балл, развёрнутый ответ — 2 балла, таблица — 3 балла ---
let quizScores = {};
let openScores = {};
let gameScore = 0;

function totalScore() {
    const quizPoints = Object.values(quizScores).reduce((a, b) => a + b, 0);
    const openPoints = Object.values(openScores).reduce((a, b) => a + b, 0);
    return quizPoints + openPoints + gameScore;
}

// --- Переключение экранов ---
function goToScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.hidden = true);
    const target = document.getElementById(screenId);
    if (target) {
        target.hidden = false;
        window.scrollTo(0, 0);
        if (screenId === 'screen-5' && typeof renderResult === 'function') renderResult();
    }
}

// --- Экран результата ---
window.renderResult = function() {
    const quizPoints = Object.values(quizScores).reduce((a, b) => a + b, 0);
    const openPoints = Object.values(openScores).reduce((a, b) => a + b, 0);
    const total = totalScore();
    const stars = Math.floor(total / 3);

    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    set('result-quiz', quizPoints + ' / 5');
    set('result-open', openPoints + ' / 10');
    set('result-game', gameScore + ' / 3');
    set('result-total', total + ' / 18');

    const wrap = document.getElementById('result-stars');
    if (wrap) {
        wrap.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            const star = document.createElement('span');
            star.className = i < stars ? 'star yellow' : 'star';
            star.textContent = '★';
            wrap.appendChild(star);
        }
    }
};

window.restartQuest = function() {
    quizScores = {};
    openScores = {};
    gameScore = 0;
    currentQuestion = 0;
    currentOpen = 0;
    renderQuiz();
    renderOpenQuestions();
    renderGame();
    goToScreen('start');
};

// --- Инициализация экранов ---
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('start-btn').addEventListener('click', () => goToScreen('screen-1'));
    
    renderCards();
    renderQuiz();
    renderOpenQuestions();
    renderGame();
});

// --- Экран 1: Карточки ---
function renderCards() {
    const container = document.getElementById('cards-container');
    container.innerHTML = '';
    
    data.peoples.forEach(p => {
        const card = document.createElement('div');
        card.className = 'info-card';
        card.innerHTML = `
            <h3>${p.name}</h3>
            <p class="short-text">${p.short}</p>
            <p class="full-text">${p.full}</p>
        `;
        card.addEventListener('click', () => {
            card.classList.toggle('expanded');
        });
        container.appendChild(card);
    });
}

// --- Экран 2: Тест (по одному вопросу на странице) ---
let currentQuestion = 0;

function renderQuiz() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = '';

    const item = data.quiz[currentQuestion];
    const box = document.createElement('div');
    box.className = 'question-box';

    let optionsHtml = '';
    item.a.forEach((opt, optIndex) => {
        optionsHtml += `<button class="option-btn" onclick="checkAnswer(this, ${optIndex === item.correct}, ${currentQuestion})">${opt}</button>`;
    });

    box.innerHTML = `
        <h4>${currentQuestion + 1} / ${data.quiz.length}. ${item.q}</h4>
        <div class="options-list">${optionsHtml}</div>
        <p class="step-hint">Выбери один вариант ответа</p>
    `;
    container.appendChild(box);

    const back = document.getElementById('quiz-back');
    const next = document.getElementById('quiz-next');
    if (back) back.textContent = currentQuestion === 0 ? 'Назад' : 'Предыдущий';
    if (next) next.textContent = currentQuestion === data.quiz.length - 1 ? 'Завершить' : 'Далее';

    const percent = Math.round(((currentQuestion + 1) / data.quiz.length) * 100);
    const label = document.getElementById('quiz-progress-text');
    const fill = document.getElementById('quiz-progress-fill');
    const bar = document.getElementById('quiz-progress-bar');
    if (label) label.textContent = `${currentQuestion + 1} / ${data.quiz.length}`;
    if (fill) fill.style.width = percent + '%';
    if (bar) bar.setAttribute('aria-valuenow', String(percent));
}

window.prevQuestion = function() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuiz();
    } else {
        goToScreen('screen-1');
    }
};

window.nextQuestion = function() {
    if (currentQuestion < data.quiz.length - 1) {
        currentQuestion++;
        renderQuiz();
    } else {
        goToScreen('screen-3');
    }
};

// Проверка ответа в тесте
window.checkAnswer = function(btn, isCorrect, questionIndex) {
    // Сбрасываем стили у всех кнопок в этом вопросе
    const parent = btn.parentElement;
    parent.querySelectorAll('.option-btn').forEach(b => {
        b.classList.remove('correct', 'wrong');
    });

    if (isCorrect) {
        btn.classList.add('correct');
        quizScores[questionIndex] = 1;
    } else {
        btn.classList.add('wrong');
        if (quizScores[questionIndex] === undefined) quizScores[questionIndex] = 0;
    }
};

// --- Экран 3: Развёрнутые вопросы (по одному, ввод без подсказок) ---
let currentOpen = 0;

function renderOpenQuestions() {
    const container = document.getElementById('open-questions-container');
    container.innerHTML = '';

    const item = data.openQuestions[currentOpen];
    const box = document.createElement('div');
    box.className = 'question-box';
    box.innerHTML = `
        <h4>${currentOpen + 1} / ${data.openQuestions.length}. ${item.q}</h4>
        <div class="answer-row">
            <input type="text" id="open-answer" class="answer-input" placeholder="Введи свой ответ" autocomplete="off">
            <button type="button" class="check-btn" onclick="checkOpenAnswer()">Проверить</button>
        </div>
        <p id="open-feedback" class="answer-feedback" role="status"></p>
    `;
    container.appendChild(box);

    const input = document.getElementById('open-answer');
    if (input) input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') checkOpenAnswer();
    });

    const back = document.getElementById('open-back');
    const next = document.getElementById('open-next');
    if (back) back.textContent = currentOpen === 0 ? 'Назад' : 'Предыдущий';
    if (next) next.textContent = currentOpen === data.openQuestions.length - 1 ? 'Завершить' : 'Далее';

    const percent = Math.round(((currentOpen + 1) / data.openQuestions.length) * 100);
    const label = document.getElementById('open-progress-text');
    const fill = document.getElementById('open-progress-fill');
    const bar = document.getElementById('open-progress-bar');
    if (label) label.textContent = `${currentOpen + 1} / ${data.openQuestions.length}`;
    if (fill) fill.style.width = percent + '%';
    if (bar) bar.setAttribute('aria-valuenow', String(percent));
}

window.checkOpenAnswer = function() {
    const input = document.getElementById('open-answer');
    const feedback = document.getElementById('open-feedback');
    if (!input || !feedback) return;
    const given = input.value.trim().toLowerCase();
    if (!given) {
        feedback.textContent = 'Введи ответ';
        feedback.className = 'answer-feedback';
        return;
    }
    const correct = data.openQuestions[currentOpen].a.toLowerCase();
    if (given === correct || given.replace(/ё/g, 'е') === correct.replace(/ё/g, 'е')) {
        feedback.textContent = '✓ Верно! +2 балла';
        feedback.className = 'answer-feedback ok';
        openScores[currentOpen] = 2;
    } else {
        feedback.textContent = '✗ Пока неверно, попробуй ещё';
        feedback.className = 'answer-feedback err';
    }
};

window.prevOpenQuestion = function() {
    if (currentOpen > 0) {
        currentOpen--;
        renderOpenQuestions();
    } else {
        goToScreen('screen-2');
    }
};

window.nextOpenQuestion = function() {
    if (currentOpen < data.openQuestions.length - 1) {
        currentOpen++;
        renderOpenQuestions();
    } else {
        goToScreen('screen-4');
    }
};

// --- Экран 4: Игра с блоками (Drag and Drop) ---
function renderGame() {
    const container = document.getElementById('game-container');
    container.innerHTML = `
        <div class="draggable-blocks" id="blocks-pool">
            ${data.game.blocks.map(b => `<div class="drag-block" draggable="true" id="block-${b}">${b}</div>`).join('')}
        </div>
        <div class="drop-zones" id="drop-zones">
            ${data.game.sentences.map((s, i) => `
                <div class="drop-zone" data-answer="${s.answer}">
                    <span>${s.text} <strong>...</strong></span>
                </div>
            `).join('')}
        </div>
    `;

    // Настройка Drag-and-Drop
    const blocks = document.querySelectorAll('.drag-block');
    const zones = document.querySelectorAll('.drop-zone');

    blocks.forEach(block => {
        block.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', block.id);
            e.dataTransfer.effectAllowed = 'move';
        });
    });

    zones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault(); // Разрешаем дроп
            zone.classList.add('hovered');
        });
        
        zone.addEventListener('dragleave', () => {
            zone.classList.remove('hovered');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('hovered');
            
            const blockId = e.dataTransfer.getData('text/plain');
            const draggedBlock = document.getElementById(blockId);
            const correctAnswer = zone.getAttribute('data-answer');
            const blockText = draggedBlock.textContent;

            if (blockText === correctAnswer) {
                // Правильный ответ
                zone.innerHTML = `<span>${zone.querySelector('span').innerHTML.replace('...', `<strong style="color: #8fd6a5;">${blockText}</strong>`)}</span>`;
                draggedBlock.remove(); // Убираем блок из пула
                zone.style.borderStyle = 'solid';
                zone.style.borderColor = '#8fd6a5';
                zone.style.background = 'rgba(30, 130, 70, 0.2)';

                const filled = Array.from(document.querySelectorAll('.drop-zone'))
                    .filter(z => z.style.borderStyle === 'solid').length;
                if (filled === data.game.sentences.length) gameScore = 3;
            } else {
                // Неправильный ответ (визуальная тряска)
                zone.style.borderColor = '#ffb3a7';
                setTimeout(() => { zone.style.borderColor = 'rgba(255, 255, 255, 0.3)'; }, 500);
            }
        });
    });
}