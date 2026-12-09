<script setup>
import { ref, computed } from 'vue';

const income = ref(80000);
const housing = ref(25000);
const food = ref(15000);
const fun = ref(10000);
const other = ref(5000);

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

// Форматирование чисел
const formatMoney = (val) => new Intl.NumberFormat('ru-RU').format(val) + ' ₽';
</script>

<template>
    <div class="bg-[var(--surface-color)] border border-[var(--border-color)] rounded-3xl p-6 md:p-8 my-8 shadow-sm">
        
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
            <!-- Доход -->
            <div class="flex flex-col gap-2">
                <div class="flex justify-between font-semibold">
                    <label>💰 Доход</label>
                    <span>{{ formatMoney(income) }}</span>
                </div>
                <input type="range" min="30000" max="300000" step="5000" v-model.number="income" class="w-full accent-[var(--primary-color)] cursor-pointer" />
            </div>

            <!-- Жилье -->
            <div class="flex flex-col gap-2">
                <div class="flex justify-between font-semibold">
                    <label>🏠 Жилье и ЖКХ</label>
                    <span>{{ formatMoney(housing) }}</span>
                </div>
                <input type="range" min="0" max="100000" step="1000" v-model.number="housing" class="w-full accent-[var(--primary-color)] cursor-pointer" />
            </div>

            <!-- Еда -->
            <div class="flex flex-col gap-2">
                <div class="flex justify-between font-semibold">
                    <label>🛒 Продукты и быт</label>
                    <span>{{ formatMoney(food) }}</span>
                </div>
                <input type="range" min="0" max="50000" step="1000" v-model.number="food" class="w-full accent-[var(--primary-color)] cursor-pointer" />
            </div>

            <!-- Развлечения -->
            <div class="flex flex-col gap-2">
                <div class="flex justify-between font-semibold">
                    <label>🎉 Развлечения</label>
                    <span>{{ formatMoney(fun) }}</span>
                </div>
                <input type="range" min="0" max="50000" step="1000" v-model.number="fun" class="w-full accent-[var(--primary-color)] cursor-pointer" />
            </div>

            <!-- Прочее -->
            <div class="flex flex-col gap-2 md:col-span-2">
                <div class="flex justify-between font-semibold">
                    <label>📦 Прочие расходы (транспорт, связь, одежда)</label>
                    <span>{{ formatMoney(other) }}</span>
                </div>
                <input type="range" min="0" max="50000" step="1000" v-model.number="other" class="w-full accent-[var(--primary-color)] cursor-pointer" />
            </div>
        </div>
        
        <p class="text-center text-sm text-[var(--text-muted)] mt-6">
            Двигай ползунки и следи за остатком. Идеальный бюджет — когда на накопления уходит минимум 20%.
        </p>
    </div>
</template>
