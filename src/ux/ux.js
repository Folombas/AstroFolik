/* UX-панель: выключатель украшений и предупреждение о тяжёлом Python-калькуляторе. */
(function () {
'use strict';
var KEY = 'astrofolik-decor';

function ready(fn) {
  if (document.readyState !== 'loading') fn();
  else document.addEventListener('DOMContentLoaded', fn);
}

function apply(on) {
  document.documentElement.classList.toggle('no-decor', !on);
}

var stored = null;
try { stored = localStorage.getItem(KEY); } catch (e) {}
apply(stored !== 'off');

ready(function () {
  if (document.querySelector('.ff-ux-bar')) return;
  var bar = document.createElement('div');
  bar.className = 'ff-ux-bar';

  var decor = document.createElement('button');
  decor.type = 'button';
  function label() {
    var off = document.documentElement.classList.contains('no-decor');
    decor.textContent = off ? '🎄 Вернуть декор' : '🚫 Убрать декор';
    decor.setAttribute('aria-pressed', off ? 'true' : 'false');
    decor.setAttribute('aria-label', off ? 'Вернуть украшения' : 'Убрать украшения и анимации');
  }
  decor.addEventListener('click', function () {
    var off = document.documentElement.classList.contains('no-decor');
    apply(off);
    try { localStorage.setItem(KEY, off ? 'on' : 'off'); } catch (e) {}
    label();
  });
  label();
  bar.appendChild(decor);
  document.body.appendChild(bar);

  /* Pyodide тянет десятки мегабайт: предупреждаем до загрузки. */
  if (location.pathname.indexOf('python-calculator') !== -1) {
    var note = document.createElement('p');
    note.style.cssText = 'margin:12px 0;padding:12px 14px;border-radius:12px;' +
      'border:1px solid rgba(150,150,170,.35);font-size:.92rem';
    var slow = navigator.connection && /2g/.test(navigator.connection.effectiveType || '');
    note.textContent = navigator.onLine
      ? (slow
          ? '⚠️ Соединение медленное: Python-среда весит десятки мегабайт, загрузка может занять минуты.'
          : 'ℹ️ Python-калькулятор загружает среду Pyodide (десятки МБ) при первом открытии. Дождитесь окончания загрузки.')
      : '⚠️ Нет сети: Python-калькулятор не сможет загрузить среду Pyodide.';
    var main = document.querySelector('main');
    if (main) main.insertBefore(note, main.firstChild);
  }
});
})();
