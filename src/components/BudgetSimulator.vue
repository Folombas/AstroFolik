<script setup>
import { ref, computed, onMounted, watch } from 'vue';

const STORAGE_KEY = 'astrofolik-budget-data';

// Значения по умолчанию
const defaults = {
    income: 80000,
    housing: 25000,
    food: 15000,
    fun: 10000,
    other: 5000
};

const income = ref(defaults.income);
const housing = ref(defaults.housing);
const food = ref(defaults.food);
const fun = ref(defaults.fun);
const other = ref(defaults.other);

// 1. Загружаем данные при монтировании компонента
onMounted(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            const data = JSON.parse(saved);
            income.value = data.income ?? defaults.income;
            housing.value = data.housing ?? defaults.housing;
            food.value = data.food ?? defaults.food;
            fun.value = data.fun ?? defaults.fun;
            other.value = data.other ?? defaults.other;
        } catch (e) {
            console.error('Ошибка чтения бюджета из LocalStorage', e);
        }
    }
});

// 2. Сохраняем данные при любом изменении ползунков
watch([income, housing, food, fun, other], () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
        income: income.value,
        housing: housing.value,
        food: food.value,
        fun: fun.value,
        other: other.value
    }));
});

// 3. Функция сброса
const resetBudget = () => {
    income.value = defaults.income;
    housing.value = defaults.housing;
    food.value = defaults.food;
    fun.value = defaults.fun;
    other.value = defaults.other;
};

// Вычисления
const totalExpenses = computed(() => housing.value + food.value + fun.value + other.value);
const savings = computed(() => income.value - totalExpenses.value);
const savingsPercent = computed(() => {
    if (income.value === 0) return 0;
    return Math.round((savings.value / income.value) * 100);
});

const status = computed(() => {
    if (savings.value < 0) return { text: 'Дефицит бюджета!', color: '#ff8a65' };
    if (savingsPercent.value < 10) return { text: 'Мало откладываете', color: '#ffb4ab' };
    if (savingsPercent.value >= 20) return { text: 'Отличный бюджет!', color: '#b6f0c2' };
    return { text: 'Неплохо, но можно лучше', color: 'var(--primary-color)' };
});

const formatMoney = (val) => new Intl.NumberFormat('ru-RU').format(val) + ' ₽';
</script>

<template>
    <div class="bg-[var(--surface-color)] border border-[var(--border-color)] rounded-3xl p-6 md:p-8 my-8 shadow-sm relative">
        
        <!-- Итоговый блок -->
        <div class="flex flex-col md:flex-row justify-between items-center bg-[var(--bg-color)] p-6 rounded-2xl border border-[var(--border-color)] mb-8">
            <div class="text-center md:text-left mb-4 md:mb-0">
                <span class="text-[var(--text-muted)] text-sm uppercase tracking-wider font-bold">Остаток на руках</span>
                <div class="text-3xl md:text-4xl font-black mt-1" :style="{ color: status.color }">
                    {{ formatMoney(savings) }}
                </div>
            </div>
            <div class="text-center md:text-right">
                <span class="text-[var(--text-muted)] text-sm uppercase tracking-wider font-bold">Статус</span>
                <div class="text-xl font-bold mt-1" :style="{ color: status.color }">
                    {{ status.text }} ({{ savingsPercent }}%)
                </div>
            </div>
        </div>

        <!-- Ползунки -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div class="flex flex-col gap-2">
                <div class="flex justify-between font-semibold">
                    <label>💰 Доход</label>
                    <span>{{ formatMoney(income) }}</span>
                </div>
                <input type="range" min="30000" max="300000" step="5000" v-model.number="income" class="w-full accent-[var(--primary-color)] cursor-pointer" />
            </div>

            <div class="flex flex-col gap-2">
                <div class="flex justify-between font-semibold">
                    <label>🏠 Жилье и ЖКХ</label>
                    <span>{{ formatMoney(housing) }}</span>
                </div>
                <input type="range" min="0" max="100000" step="1000" v-model.number="housing" class="w-full accent-[var(--primary-color)] cursor-pointer" />
            </div>

            <div class="flex flex-col gap-2">
                <div class="flex justify-between font-semibold">
                    <label>🛒 Продукты и быт</label>
                    <span>{{ formatMoney(food) }}</span>
                </div>
                <input type="range" min="0" max="50000" step="1000" v-model.number="food" class="w-full accent-[var(--primary-color)] cursor-pointer" />
            </div>

            <div class="flex flex-col gap-2">
                <div class="flex justify-between font-semibold">
                    <label>🎉 Развлечения</label>
                    <span>{{ formatMoney(fun) }}</span>
                </div>
                <input type="range" min="0" max="50000" step="1000" v-model.number="fun" class="w-full accent-[var(--primary-color)] cursor-pointer" />
            </div>

            <div class="flex flex-col gap-2 md:col-span-2">
                <div class="flex justify-between font-semibold">
                    <label>📦 Прочие расходы (транспорт, связь, одежда)</label>
                    <span>{{ formatMoney(other) }}</span>
                </div>
                <input type="range" min="0" max="50000" step="1000" v-model.number="other" class="w-full accent-[var(--primary-color)] cursor-pointer" />
            </div>
        </div>
        
        <div class="flex flex-col md:flex-row justify-between items-center mt-8 gap-4">
            <p class="text-sm text-[var(--text-muted)] m-0 text-center md:text-left">
                Двигай ползунки и следи за остатком. Идеальный бюджет — когда на накопления уходит минимум 20%.
            </p>
            <button @click="resetBudget" class="px-4 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] hover:border-[var(--primary-color)] transition-colors cursor-pointer whitespace-nowrap">
                🔄 Сбросить
            </button>
        </div>
    </div>
</template>
