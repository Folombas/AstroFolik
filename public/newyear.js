document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('snow-toggle');
  if (!btn) return;
  let container = document.getElementById('snow-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'snow-container';
    document.body.appendChild(container);
  }
  const KEY = 'astrofolik-snow';
  const saved = localStorage.getItem(KEY);
  let enabled = saved === '1';

  function createFlakes() {
    if (container.children.length) return;
    for (let i = 0; i < 30; i++) {
      const f = document.createElement('div');
      f.className = 'snowflake';
      f.textContent = '❄';
      f.style.left = Math.random() * 100 + 'vw';
      f.style.animationDuration = (Math.random() * 5 + 5) + 's';
      f.style.fontSize = (Math.random() * 1 + 0.5) + 'em';
      f.style.opacity = Math.random() * 0.7 + 0.3;
      f.style.animationDelay = Math.random() * 5 + 's';
      container.appendChild(f);
    }
  }

  function apply(state) {
    enabled = state;
    if (enabled) createFlakes();
    container.style.display = enabled ? 'block' : 'none';
    btn.classList.toggle('on', enabled);
    btn.textContent = enabled ? '🌨️' : '❄️';
    localStorage.setItem(KEY, enabled ? '1' : '0');
  }

  btn.addEventListener('click', () => apply(!enabled));
  apply(enabled);
});
