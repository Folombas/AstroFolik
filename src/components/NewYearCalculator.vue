<script setup>
import { ref } from 'vue';
const gifts = ref(5000);
const table = ref(4000);
const fun = ref(2000);
const fmt = (n) => n.toLocaleString('ru-RU') + ' ₽';
const total = () => gifts.value + table.value + fun.value;
</script>
<template>
  <div class="p-6 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]">
    <h2 class="text-2xl font-bold text-[var(--primary-color)] mb-4">Калькулятор Нового года</h2>
    <div class="flex flex-col gap-4">
      <label class="flex justify-between items-center gap-4">
        <span class="w-32">Подарки</span>
        <input type="range" min="0" max="30000" step="500" v-model.number="gifts" class="flex-1" />
        <output class="w-24 text-right">{{ fmt(gifts) }}</output>
      </label>
      <label class="flex justify-between items-center gap-4">
        <span class="w-32">Стол</span>
        <input type="range" min="0" max="30000" step="500" v-model.number="table" class="flex-1" />
        <output class="w-24 text-right">{{ fmt(table) }}</output>
      </label>
      <label class="flex justify-between items-center gap-4">
        <span class="w-32">Развлечения</span>
        <input type="range" min="0" max="20000" step="500" v-model.number="fun" class="flex-1" />
        <output class="w-24 text-right">{{ fmt(fun) }}</output>
      </label>
    </div>
    <div class="mt-6 text-xl font-bold text-[var(--primary-color)]">Итого: {{ fmt(total()) }}</div>
  </div>
</template>
