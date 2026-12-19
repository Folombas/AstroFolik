document.addEventListener('DOMContentLoaded', () => {
  const tips = [
    'Составьте список подарков и бюджет заранее.',
    'Сравнивайте цены — «скидка» не всегда выгодна.',
    'Отложите 10% дохода на праздничные траты.',
    'Не берите кредит на праздник.',
    'Готовьте дома: салаты обходятся дешевле.',
    'Идите в магазин со списком и сытым.',
    'Используйте кэшбэк-карты для покупок.',
    'Откажитесь от импульсивных покупок.',
    'Сравнивайте цену за килограмм, а не за упаковку.',
    'Сделайте подарок своими руками — это ценно.',
    'Планируйте меню из 5–6 блюд, а не из 15.',
    'Покупайте сезонные продукты — они дешевле.',
    'Начните откладывать на подарки в ноябре.',
    'Проверьте подписки и отключите лишние.',
    'Заведите отдельный конверт на праздник.',
    'Не покупайте еду «на всякий случай».',
    'Запишите все траты за день — увидите лишнее.',
    'Выберите подарок из списка желаний друзей.',
    'Сравните цены в трёх магазинах.',
    'Используйте купоны и промокоды.',
    'Не тратьте на то, что не входит в бюджет.',
    'Определите «потолок» праздничных расходов.',
    'Разделите бюджет: стол, подарки, развлечения.',
    'Сделайте праздник дома, а не в дорогом кафе.',
    'Подарите впечатление, а не вещь.',
    'Следите за акциями, но покупайте осознанно.',
    'Проверьте, есть ли у вас подушка безопасности.',
    'Составьте план на январь уже сейчас.',
    'Не стесняйтесь обсуждать бюджет с семьёй.',
    'Ведите учёт праздничных трат.',
    'Встретьте Новый год без долгов — главный подарок себе.'
  ];
  const grid = document.getElementById('advent-grid');
  const modal = document.getElementById('advent-modal');
  const dayEl = document.getElementById('advent-day');
  const textEl = document.getElementById('advent-text');
  const closeBtn = document.getElementById('advent-close');
  if (!grid) return;

  const KEY = 'astrofolik-advent-opened';
  let opened = JSON.parse(localStorage.getItem(KEY) || '[]');

  function render() {
    grid.innerHTML = '';
    for (let d = 1; d <= 31; d++) {
      const el = document.createElement('button');
      el.className = 'aspect-square rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] font-bold text-lg hover:border-[var(--primary-color)] transition';
      el.textContent = opened.includes(d) ? '✓' : d;
      el.addEventListener('click', () => openDay(d));
      grid.appendChild(el);
    }
  }

  function openDay(d) {
    if (!opened.includes(d)) {
      opened.push(d);
      localStorage.setItem(KEY, JSON.stringify(opened));
      render();
    }
    dayEl.textContent = `День ${d}`;
    textEl.textContent = tips[d - 1] || '';
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  });

  render();
});
