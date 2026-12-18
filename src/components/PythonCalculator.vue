<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Chart from 'chart.js/auto';

const principal = ref(100000);
const monthly = ref(5000);
const rate = ref(10);
const years = ref(10);
const result = ref(null);
const loading = ref(true);
const error = ref('');

let pyodide = null;
let chart = null;
const canvas = ref(null);

async function initPyodide() {
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
  document.head.appendChild(script);
  await new Promise((res, rej) => { script.onload = res; script.onerror = rej; });
  pyodide = await window.loadPyodide();
  const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
  const resp = await fetch(`${base}python/compound.py`);
  await pyodide.runPythonAsync(await resp.text());
}

function calculate() {
  if (!pyodide) return;
  try {
    const total = pyodide.runPython(`
from compound import compound_interest
compound_interest(${principal.value}, ${monthly.value}, ${rate.value}, ${years.value})
`);
    result.value = total;

    const json = pyodide.runPython(`
from compound import yearly_breakdown
yearly_breakdown(${principal.value}, ${monthly.value}, ${rate.value}, ${years.value})
`);
    const data = JSON.parse(json);
    drawChart(data);
  } catch (e) {
    error.value = 'Ошибка расчёта: ' + e.message;
  }
}

function drawChart(data) {
  if (!canvas.value) return;
  if (chart) chart.destroy();
  const labels = data.map((_, i) => `${i + 1} год`);
  chart = new Chart(canvas.value, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Накопления, ₽',
        data,
        borderColor: '#D0BCFF',
        backgroundColor: 'rgba(208,188,255,0.2)',
        fill: true,
        tension: 0.3,
      }],
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#E6E0E9' } } },
      scales: {
        x: { ticks: { color: '#CAC4D0' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { ticks: { color: '#CAC4D0' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      },
    },
  });
}

onMounted(async () => {
  try {
    await initPyodide();
    loading.value = false;
    calculate();
  } catch (e) {
    error.value = 'Не удалось загрузить Python: ' + e.message;
    loading.value = false;
  }
});

onUnmounted(() => { if (chart) chart.destroy(); });
</script>

<template>
  <div class="p-6 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]">
    <h2 class="text-2xl font-bold text-[var(--primary-color)] mb-4">🐍 Python-калькулятор сложного процента</h2>

    <div v-if="loading" class="text-[var(--text-muted)]">Загрузка Python (Pyodide)...</div>
    <div v-else-if="error" class="text-red-500">{{ error }}</div>
    <template v-else>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="flex flex-col gap-1">
          <span class="text-sm text-[var(--text-muted)]">Начальная сумма, ₽</span>
          <input v-model.number="principal" type="number" class="p-2 rounded-lg border border-[var(--border-color)] bg-transparent" />
        </label>
        <label class="flex flex-col gap-1">
          <span class="text-sm text-[var(--text-muted)]">Ежемесячный взнос, ₽</span>
          <input v-model.number="monthly" type="number" class="p-2 rounded-lg border border-[var(--border-color)] bg-transparent" />
        </label>
        <label class="flex flex-col gap-1">
          <span class="text-sm text-[var(--text-muted)]">Ставка, % годовых</span>
          <input v-model.number="rate" type="number" class="p-2 rounded-lg border border-[var(--border-color)] bg-transparent" />
        </label>
        <label class="flex flex-col gap-1">
          <span class="text-sm text-[var(--text-muted)]">Срок, лет</span>
          <input v-model.number="years" type="number" class="p-2 rounded-lg border border-[var(--border-color)] bg-transparent" />
        </label>
      </div>

      <button @click="calculate" class="mt-4 px-6 py-3 rounded-full bg-[var(--primary-color)] text-[var(--primary-text)] font-bold">
        Рассчитать
      </button>

      <div v-if="result !== null" class="mt-4 text-xl font-bold text-[var(--primary-color)]">
        Итог: {{ result.toLocaleString('ru-RU') }} ₽
      </div>

      <canvas ref="canvas" class="mt-6 max-h-[320px]"></canvas>
    </template>
  </div>
</template>
