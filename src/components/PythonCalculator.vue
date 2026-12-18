<script setup>
import { ref, onMounted } from 'vue';

const principal = ref(100000);
const monthly = ref(5000);
const rate = ref(10);
const years = ref(5);
const result = ref(null);
const loading = ref(true);
const error = ref('');

let pyodide = null;

onMounted(async () => {
  try {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
    document.head.appendChild(script);
    await new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = reject;
    });
    pyodide = await window.loadPyodide();
    const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
    const resp = await fetch(`${base}python/compound.py`);
    const code = await resp.text();
    await pyodide.runPythonAsync(code);
    loading.value = false;
    calculate();
  } catch (e) {
    error.value = 'Не удалось загрузить Python: ' + e.message;
    loading.value = false;
  }
});

function calculate() {
  if (!pyodide) return;
  try {
    const total = pyodide.runPython(`
from compound import compound_interest
compound_interest(${principal.value}, ${monthly.value}, ${rate.value}, ${years.value})
`);
    result.value = total;
  } catch (e) {
    error.value = 'Ошибка расчёта: ' + e.message;
  }
}
</script>

<template>
  <div class="p-6 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]">
    <h2 class="text-2xl font-bold text-[var(--primary-color)] mb-4">🐍 Python-калькулятор сложного процента</h2>

    <div v-if="loading" class="text-[var(--text-muted)]">Загрузка Python (Pyodide)...</div>
    <div v-else-if="error" class="text-red-500">{{ error }}</div>
    <div v-else class="grid gap-4 sm:grid-cols-2">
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
  </div>
</template>
