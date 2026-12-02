// Данные квеста (встроены для удобства)
const data = {
    peoples: [
        { id: 1, name: "Удмурты", short: "Коренной народ Удмуртии.", full: "Удмурты — коренной народ. Традиционный музыкальный инструмент — крезь (гусли)." },
        { id: 2, name: "Русские", short: "Живут повсеместно.", full: "Русские проживают в Удмуртии повсеместно. Один из символов — гармонь." },
        { id: 3, name: "Татары", short: "Второй по численности народ.", full: "Татары — второй по численности народ. Праздник Сабантуй отмечают после весенних работ." },
        { id: 4, name: "Марийцы", short: "Живут на юге республики.", full: "Марийцы живут на юге Удмуртии. У них богатые традиции песен и обрядов." }
    ],
    quiz: [
        { q: "Как называется традиционный удмуртский инструмент?", a: ["Крезь", "Балалайка", "Курай"], correct: 0 },
        { q: "Какой праздник плуга отмечают татары?", a: ["Масленица", "Сабантуй", "Гырон быдтон"], correct: 1 },
        { q: "Сколько народов в этом квесте?", a: ["2", "4", "6"], correct: 1 },
        { q: "Кто главный герой?", a: ["Элик", "Иван", "Айгуль"], correct: 0 },
        { q: "Что важно для марийской культуры?", a: ["Только спорт", "Кино", "Песни и обряды"], correct: 2 }
    ],
    openQuestions: [
        { q: "Назови коренной народ Удмуртии.", a: "Удмурты" },
        { q: "Какой инструмент является символом русских?", a: "Гармонь" },
        { q: "Что такое Сабантуй?", a: "Праздник плуга" },
        { q: "Где живут марийцы в Удмуртии?", a: "На юге" },
        { q: "Как зовут проводника квеста?", a: "Элик" }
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

// --- Переключение экранов ---
function goToScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.hidden = true);
    const target = document.getElementById(screenId);
    if (target) {
        target.hidden = false;
        window.scrollTo(0, 0);
    }
}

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
        optionsHtml += `<button class="option-btn" onclick="checkAnswer(this, ${optIndex === item.correct})">${opt}</button>`;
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
window.checkAnswer = function(btn, isCorrect) {
    // Сбрасываем стили у всех кнопок в этом вопросе
    const parent = btn.parentElement;
    parent.querySelectorAll('.option-btn').forEach(b => {
        b.classList.remove('correct', 'wrong');
    });
    
    if (isCorrect) {
        btn.classList.add('correct');
    } else {
        btn.classList.add('wrong');
    }
};

// --- Экран 3: Развернутые вопросы ---
function renderOpenQuestions() {
    const container = document.getElementById('open-questions-container');
    container.innerHTML = '';

    data.openQuestions.forEach((item, index) => {
        const box = document.createElement('div');
        box.className = 'question-box';
        box.innerHTML = `
            <h4>${index + 1}. ${item.q}</h4>
            <p style="font-size: 14px; color: #ffb3a7; margin-top: 10px;">Подсказка: ${item.a}</p>
        `;
        container.appendChild(box);
    });
}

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
            } else {
                // Неправильный ответ (визуальная тряска)
                zone.style.borderColor = '#ffb3a7';
                setTimeout(() => { zone.style.borderColor = 'rgba(255, 255, 255, 0.3)'; }, 500);
            }
        });
    });
}