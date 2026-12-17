document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('cyber-toggle');
  if (!btn) return;

  const KEY = 'astrofolik-cyber';
  let enabled = localStorage.getItem(KEY) === '1';

  const canvas = document.createElement('canvas');
  canvas.id = 'cyber-rain';
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9995;display:none;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let raf = null;
  let drops = [];

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    const cols = Math.floor(canvas.width / 16);
    drops = new Array(cols).fill(1);
  }
  window.addEventListener('resize', resize);
  resize();

  function draw() {
    ctx.fillStyle = 'rgba(5,6,10,0.12)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00f0ff';
    ctx.font = '16px monospace';
    for (let i = 0; i < drops.length; i++) {
      const x = i * 16;
      const y = drops[i] * 16;
      ctx.fillText(Math.random() > 0.5 ? '1' : '0', x, y);
      if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    raf = requestAnimationFrame(draw);
  }

  function apply(state) {
    enabled = state;
    document.documentElement.classList.toggle('cyber-mode', enabled);
    canvas.style.display = enabled ? 'block' : 'none';
    btn.textContent = enabled ? '💾' : '⚡';
    btn.classList.toggle('on', enabled);
    localStorage.setItem(KEY, enabled ? '1' : '0');

    if (enabled) {
      if (!raf) draw();
    } else {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  btn.addEventListener('click', () => apply(!enabled));
  apply(enabled);
});
