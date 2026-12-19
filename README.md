# AstroFolik — финансовая грамотность на Astro

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## 🎄 Новогодняя тема
- Гирлянда, снеговик и сугробы на всех страницах.
- Кнопка `❄️` (справа сверху) включает/выключает снежинки.
- Состояние снега хранится в `localStorage` (`astrofolik-snow`).
- Навигация в шапке исправлена: ссылки больше не слипаются.

## ❄️ Сугробы и статьи
- Сугробы снега по углам экрана (`.snowdrift::before/::after`), видны в обеих темах.
- Новая статья: `src/pages/articles/newyear-shopping.astro` — новогодний шопинг без пустого кошелька.

## 🎄 Ёлка в углу
- В левом нижнем углу (над сугробом) добавлена новогодняя ёлка.
- Изображение: `public/christmas-tree.svg` (Public Domain, OpenClipart).
- Позиционирование: `.xmas-tree-corner` в `newyear.css`.

## 🎅 Дед Мороз
- В правом нижнем углу (левее снеговика) добавлен Дед Мороз.
- Изображение: `public/santa.svg` — эмодзи 1F385 из OpenMoji (CC BY-SA 4.0, https://openmoji.org).
- Позиционирование: `.santa-corner` в `newyear.css`.

## ⚡ Кибер-техно Новый год
- Кнопка `⚡` (справа сверху) включает кибер-режим: неоновая сетка, скан-линии, глитч заголовка, matrix-дождь.
- В кибер-режиме обычные ёлка/снеговик/Дед Мороз скрываются, появляются неоновый робот (`cyber-robot.svg`) и пиксельная ёлка (`cyber-tree.svg`).
- Гирлянда перекрашивается в cyan / magenta / lime.
- Состояние хранится в `localStorage` (`astrofolik-cyber`).

## 🎨 Tailwind CSS v4
- Токены M3 (цвета, шрифты, радиусы) вынесены в `@theme` в `src/styles/global.css`.
- Компоненты `Card`, `Button`, `Hero`, `Header` переписаны на Tailwind-утилиты.
- Подключены плагины `@tailwindcss/typography` и `@tailwindcss/forms`.
- Статьи используют класс `prose` для типографики.

## ⚡ Кибер-режим: статьи
- В кибер-режиме (кнопка ⚡) на главной появляется секция «Статьи по кибербезопасности» с карточками.
- Статьи: `articles/cyber-hygiene` (пароли, 2FA, обновления) и `articles/social-engineering` (звонки из банка, фишинг, SIM-swap, дипфейки).
- Секция `.cyber-articles` скрыта по умолчанию и показывается при `html.cyber-mode`.

## 🐍 Python в браузере (Pyodide)
- Страница `/python-calculator/` запускает Python-скрипт `public/python/compound.py` через Pyodide (WebAssembly).
- Компонент `PythonCalculator.vue` загружает Pyodide с CDN и выполняет расчёт сложного процента.
- Это добавляет Python в стек проекта и показывает, что GitHub Pages может исполнять Python-код на стороне клиента.

## 📈 Визуализация и контент
- Python-калькулятор теперь строит график роста накоплений по годам (Chart.js).
- Разделы `finlit`, `loans`, `health`, `vyhod` наполнены реальным контентом: инфляция, подушка, стоимость кредитов, план выхода из ямы.

## ⚡ Кибер-режим: оверлей и кибер-Дед Мороз
- Секция «Статьи по кибербезопасности» теперь оверлей по центру экрана (`.cyber-articles` с `position: fixed`), появляется с плавным масштабированием и неоновым свечением (`.cyber-articles__box` + `@keyframes cyber-glow`).
- Добавлен неоновый кибер-Дед Мороз (`public/cyber-santa.svg`) в левом верхнем углу; виден только в кибер-режиме.

## 📰 Кибер-статьи: встроенные секции
- На `/articles/` блок «Статьи по кибербезопасности» встроен в страницу (`.cyber-articles-static`), дублирующие карточки из общей сетки убраны.
- На главной секция `.cyber-articles` показывается только в кибер-режиме, тоже в потоке (без fixed-оверлея).
- Добавлен нижний отступ у `main`, чтобы фиксированные ёлка, снеговик и Дед Мороз не перекрывали контент на мобильных.

## ♿ Юзабилити и доступность

- Украшения (ёлка, снеговик, Дед Мороз, сугробы) не перехватывают клики и скрыты от скринридера.
- На экранах уже 768px фиксированные углы отключаются, чтобы не перекрывать контент.
- Учтён `prefers-reduced-motion`: анимации гасятся системной настройкой.
- Кнопка «🚫 Убрать декор» выключает все украшения и анимации, выбор хранится в `localStorage` (`astrofolik-decor`).
- Есть skip-link «Перейти к содержимому», видимый фокус и отступ якорей под липкую шапку.
- Переключатели ❄️ и ⚡ получили `aria-label` и `aria-pressed`, Escape закрывает кибер-оверлей.
- На `/python-calculator/` выводится предупреждение о размере Pyodide и о состоянии сети.
- Проверка после сборки: `npm run build && npm run audit:a11y`.

## 📚 Глоссарий и автолинковка
- `src/data/glossary.js` — словарь терминов: `term`, `url`, `description`.
- `src/pages/glossary.astro` — страница глоссария с живым фильтром.
- `public/autolinks.js` — находит первое вхождение термина в тексте и оборачивает в `<a class="autolink">` со ссылкой на нужную страницу. Работает в `main`/`article`, исключает `a`, заголовки, `code`, `pre`, `script`, `style`, кнопки, поля и `.no-autolink`. Не создаёт ссылку на текущую страницу и не дублирует существующие.
- Термины передаются в браузер через `window.__GLOSSARY__` (`define:vars` в `Layout.astro`), base берётся из `document.body.dataset.base`.
- Ссылка на глоссарий добавлена в Header и Footer.

## 🧩 Новые технологии
- **Svelte** — компонент `InflationCalculator.svelte` с реактивными полями и графиком.
- **D3.js** — линейный график покупательной способности денег по годам.
- Страница `/inflation/` — калькулятор инфляции.
- **Автолинковка** теперь грузит `public/glossary.json` через `fetch` (надёжнее, чем `define:vars`).
