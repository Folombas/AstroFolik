<script>
  import { onMount } from 'svelte';
  import * as d3 from 'd3';

  let amount = 100000;
  let years = 10;
  let inflation = 8;
  let chartEl;

  $: data = Array.from({ length: years + 1 }, (_, i) => ({
    year: i,
    value: amount / Math.pow(1 + inflation / 100, i)
  }));

  $: if (chartEl) draw(data);

  function draw(data) {
    const width = 640;
    const height = 320;
    const margin = { top: 20, right: 20, bottom: 30, left: 70 };
    d3.select(chartEl).selectAll('*').remove();
    const svg = d3.select(chartEl)
      .append('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', '100%')
      .attr('height', height);
    const x = d3.scaleLinear().domain([0, years]).range([margin.left, width - margin.right]);
    const y = d3.scaleLinear().domain([0, d3.max(data, d => d.value)]).nice().range([height - margin.bottom, margin.top]);
    svg.append('g').attr('transform', `translate(0,${height - margin.bottom})`).call(d3.axisBottom(x).ticks(Math.min(years, 10)).tickFormat(d3.format('d')));
    svg.append('g').attr('transform', `translate(${margin.left},0)`).call(d3.axisLeft(y).ticks(5));
    const line = d3.line().x(d => x(d.year)).y(d => y(d.value));
    svg.append('path').datum(data).attr('fill', 'none').attr('stroke', '#D0BCFF').attr('stroke-width', 2.5).attr('d', line);
    svg.selectAll('circle').data(data).enter().append('circle')
      .attr('cx', d => x(d.year)).attr('cy', d => y(d.value)).attr('r', 3).attr('fill', '#D0BCFF');
  }

  onMount(() => draw(data));
</script>

<div class="p-6 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]">
  <h2 class="text-2xl font-bold text-[var(--primary-color)] mb-4">Калькулятор инфляции</h2>
  <div class="grid gap-4 sm:grid-cols-3 mb-4">
    <label class="flex flex-col gap-1">
      <span class="text-sm text-[var(--text-muted)]">Сумма, ₽</span>
      <input type="number" bind:value={amount} class="p-2 rounded-lg border border-[var(--border-color)] bg-transparent" />
    </label>
    <label class="flex flex-col gap-1">
      <span class="text-sm text-[var(--text-muted)]">Срок, лет</span>
      <input type="number" bind:value={years} min="1" max="50" class="p-2 rounded-lg border border-[var(--border-color)] bg-transparent" />
    </label>
    <label class="flex flex-col gap-1">
      <span class="text-sm text-[var(--text-muted)]">Инфляция, % в год</span>
      <input type="number" bind:value={inflation} min="0" max="50" step="0.5" class="p-2 rounded-lg border border-[var(--border-color)] bg-transparent" />
    </label>
  </div>
  <div bind:this={chartEl} class="w-full"></div>
  <p class="mt-4 text-[var(--text-muted)]">
    Через {years} лет покупательная способность составит примерно {Math.round(amount / Math.pow(1 + inflation / 100, years)).toLocaleString('ru-RU')} ₽ в сегодняшних ценах.
  </p>
</div>
