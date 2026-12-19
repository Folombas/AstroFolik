(function () {
  const SKIP = 'a, h1, h2, h3, h4, h5, h6, code, pre, script, style, button, input, textarea, select, svg, canvas, [data-no-autolink], .no-autolink, .autolink';

  function getBase() {
    const b = document.body && document.body.dataset ? document.body.dataset.base : '/';
    if (!b) return '/';
    return b.endsWith('/') ? b : b + '/';
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function makeRegex(term) {
    return new RegExp('(?<![\\p{L}\\p{N}_])' + escapeRegExp(term) + '(?![\\p{L}\\p{N}_])', 'iu');
  }

  function collectTextNodes(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    return nodes;
  }

  async function run() {
    if (location.pathname.includes('/glossary')) return;
    const base = getBase();
    let glossary;
    try {
      const res = await fetch(base + 'glossary.json', { cache: 'no-store' });
      glossary = await res.json();
    } catch (e) {
      console.warn('autolinks: glossary.json не загружен', e);
      return;
    }
    if (!Array.isArray(glossary) || !glossary.length) return;

    const sorted = glossary.slice().sort((a, b) => b.term.length - a.term.length);
    const used = new Set();
    let added = 0;
    const maxLinks = 25;
    const root = document.querySelector('main') || document.body;

    for (const item of sorted) {
      if (added >= maxLinks) break;
      const termKey = item.term.toLowerCase();
      if (used.has(termKey)) continue;

      const target = base + item.url.replace(/^\//, '');
      if (location.pathname.endsWith(item.url) || location.pathname.endsWith(item.url + '/')) {
        used.add(termKey);
        continue;
      }
      if (document.querySelector('a.autolink[href="' + target + '"]')) {
        used.add(termKey);
        continue;
      }

      const re = makeRegex(item.term);
      const nodes = collectTextNodes(root);
      for (const node of nodes) {
        const text = node.nodeValue;
        const m = re.exec(text);
        if (!m) continue;
        const start = m.index;
        const end = start + m[0].length;
        const before = text.slice(0, start);
        const match = text.slice(start, end);
        const after = text.slice(end);

        const a = document.createElement('a');
        a.className = 'autolink';
        a.href = target;
        a.textContent = match;
        if (item.description) a.title = item.description;

        const frag = document.createDocumentFragment();
        if (before) frag.appendChild(document.createTextNode(before));
        frag.appendChild(a);
        if (after) frag.appendChild(document.createTextNode(after));

        node.parentNode.replaceChild(frag, node);
        used.add(termKey);
        added++;
        break;
      }
    }
  }

  function safeRun() {
    run().catch((e) => console.warn('autolinks error', e));
  }

  window.addEventListener('DOMContentLoaded', safeRun);
  document.addEventListener('astro:page-load', safeRun);
})();
