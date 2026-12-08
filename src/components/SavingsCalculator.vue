<script setup>
import { ref, computed } from 'vue';

// Реактивное состояние (вместо document.getElementById)
const dailyAmount = ref(300);

// Вычисляемое значение (пересчитывается автоматически при изменении dailyAmount)
const monthlyTotal = computed(() => (dailyAmount.value * 30).toLocaleString('ru-RU'));
const yearlyTotal = computed(() => (dailyAmount.value * 365).toLocaleString('ru-RU'));
</script>

<template>
  <div class="calculator">
    <h3>Калькулятор экономии</h3>
    <p>Сколько вы тратите в день на мелочи (кофе, перекусы)?</p>
    
    <div class="slider-container">
      <input 
        type="range" 
        min="100" 
        max="2000" 
        step="50" 
        v-model="dailyAmount" 
      />
      <div class="slider-value">{{ dailyAmount }} ₽</div>
    </div>

    <div class="results">
      <div class="result-card">
        <span>За месяц</span>
        <strong>{{ monthlyTotal }} ₽</strong>
      </div>
      <div class="result-card highlight">
        <span>За год</span>
        <strong>{{ yearlyTotal }} ₽</strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.calculator {
  background: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 24px;
  margin-top: 2rem;
}
h3 { margin-top: 0; color: var(--primary-color); }
.slider-container { margin: 20px 0; text-align: center; }
input[type="range"] { width: 100%; max-width: 400px; accent-color: var(--primary-color); }
.slider-value { font-size: 2rem; font-weight: bold; color: var(--text-color); margin-top: 10px; }
.results { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 20px; }
.result-card { background: var(--bg-color); padding: 16px; border-radius: 12px; text-align: center; border: 1px solid var(--border-color); }
.result-card span { display: block; font-size: 0.9rem; color: var(--text-muted); margin-bottom: 8px; }
.result-card strong { font-size: 1.5rem; color: var(--text-color); }
.result-card.highlight { border-color: var(--primary-color); }
.result-card.highlight strong { color: var(--primary-color); }
</style>
