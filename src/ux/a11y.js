/* Доступность: skip-link, aria-pressed у переключателей, Escape для оверлеев. */
(function () {
'use strict';

function ready(fn) {
  if (document.readyState !== 'loading') fn();
  else document.addEventListener('DOMContentLoaded', fn);
}

ready(function () {
  var main = document.querySelector('main') || document.getElementById('main-content');
  if (main && !document.querySelector('.ff-skip')) {
    if (!main.id) main.id = 'main-content';
    main.setAttribute('tabindex', '-1');
    var skip = document.createElement('a');
    skip.className = 'ff-skip';
    skip.href = '#' + main.id;
    skip.textContent = 'Перейти к содержимому';
    skip.addEventListener('click', function () { main.focus(); });
    document.body.insertBefore(skip, document.body.firstChild);
  }

  /* Декоративные узлы прячем от скринридера. */
  var decor = document.querySelectorAll(
    '.snowdrift, .xmas-tree-corner, .santa-corner, .garland, .matrix-rain, .scan-lines,' +
    '.cyber-robot-corner, .cyber-tree-corner, .cyber-santa-corner'
  );
  Array.prototype.forEach.call(decor, function (el) {
    el.setAttribute('aria-hidden', 'true');
  });

  /* Кнопки-переключатели ❄️ и ⚡: имя и состояние для скринридера. */
  var toggles = [];
  Array.prototype.forEach.call(document.querySelectorAll('button'), function (b) {
    var t = (b.textContent || '').trim();
    if (t === '❄️' || t === '⚡') toggles.push(b);
  });
  function sync() {
    toggles.forEach(function (b) {
      var snow = (b.textContent || '').trim() === '❄️';
      var key = snow ? 'astrofolik-snow' : 'astrofolik-cyber';
      var on = false;
      try { on = localStorage.getItem(key) === '1' || localStorage.getItem(key) === 'true'; } catch (e) {}
      if (snow) on = on || !document.documentElement.classList.contains('no-snow');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', snow ? 'Снег на странице' : 'Кибер-режим');
      b.title = snow ? 'Включить или выключить снег' : 'Включить или выключить кибер-режим';
    });
  }
  toggles.forEach(function (b) { b.addEventListener('click', function () { setTimeout(sync, 60); }); });
  sync();

  /* Escape закрывает кибер-оверлей, если он ещё где-то остался. */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var overlay = document.querySelector('.cyber-articles');
    if (!overlay) return;
    var style = window.getComputedStyle(overlay);
    if (style.position === 'fixed' && style.display !== 'none') {
      document.documentElement.classList.remove('cyber-mode');
      try { localStorage.setItem('astrofolik-cyber', '0'); } catch (err) {}
      sync();
    }
  });
});
})();
