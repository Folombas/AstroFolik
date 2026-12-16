document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('quiz-root');
  if (!root) return;

  const questions = [
    { q: 'Что такое подушка безопасности?', a: ['Кредитная карта', 'Резерв на 3–6 месяцев расходов', 'Инвестиции в акции'], correct: 1 },
    { q: 'Какое правило распределения бюджета считается базовым?', a: ['50/30/20', '70/20/10', '100/0/0'], correct: 0 },
    { q: 'Что делать, если не хватает денег до зарплаты?', a: ['Взять микрозаём', 'Пересмотреть расходы и бюджет', 'Занять у друзей'], correct: 1 },
    { q: 'Что такое сложный процент?', a: ['Процент только на вложенную сумму', 'Процент на процент', 'Штраф за просрочку'], correct: 1 },
    { q: 'Как безопаснее хранить пароли?', a: ['В заметках телефона', 'В менеджере паролей', 'В одном файле на рабочем столе'], correct: 1 }
  ];

  let current = 0;
  let score = 0;

  function render() {
    if (current >= questions.length) {
      const pct = Math.round((score / questions.length) * 100);
      root.innerHTML = `<div class="p-6 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]">
        <h2 class="text-2xl font-bold mb-2">Результат: ${pct}%</h2>
        <p class="text-[var(--text-muted)] mb-4">${pct >= 80 ? 'Отлично! Ты хорошо разбираешься в финансах.' : pct >= 50 ? 'Неплохо, но есть что подтянуть.' : 'Стоит изучить базовые статьи.'}</p>
        <button id="quiz-restart" class="px-6 py-3 rounded-full bg-[var(--primary-color)] text-[var(--primary-text)] font-bold">Пройти заново</button>
      </div>`;
      document.getElementById('quiz-restart')?.addEventListener('click', () => {
        current = 0; score = 0; render();
      });
      return;
    }
    const q = questions[current];
    root.innerHTML = `<div class="p-6 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]">
      <p class="text-sm text-[var(--text-muted)] mb-2">Вопрос ${current + 1} из ${questions.length}</p>
      <h2 class="text-xl font-bold mb-4">${q.q}</h2>
      <div class="flex flex-col gap-3">${q.a.map((ans, i) => `<button class="quiz-answer px-4 py-3 rounded-xl border border-[var(--border-color)] text-left hover:border-[var(--primary-color)]" data-i="${i}">${ans}</button>`).join('')}</div>
    </div>`;
    root.querySelectorAll('.quiz-answer').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.i, 10);
        if (i === q.correct) score++;
        current++;
        render();
      });
    });
  }

  render();
});
