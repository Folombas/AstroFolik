<script setup>
import { ref, computed } from 'vue';

const habits = ref([
    { id: 1, text: 'Беру термос с кофе из дома', done: false },
    { id: 2, text: 'Хожу в магазин со списком', done: false },
    { id: 3, text: 'Использую кэшбэк-карты', done: false },
    { id: 4, text: 'Отключил лишние подписки', done: false },
    { id: 5, text: 'Применяю правило 24 часов перед покупкой', done: false }
]);

const progress = computed(() => {
    const completed = habits.value.filter(h => h.done).length;
    return Math.round((completed / habits.value.length) * 100);
});
</script>

<template>
    <div class="bg-[var(--surface-color)] border border-[var(--border-color)] rounded-2xl p-6 my-6">
        <div class="flex justify-between items-center mb-4">
            <h3 class="text-xl font-bold m-0 text-[var(--text-color)]">Мой прогресс</h3>
            <span class="text-[var(--primary-color)] font-bold text-2xl">{{ progress }}%</span>
        </div>
        
        <!-- Полоса прогресса -->
        <div class="w-full bg-[var(--bg-color)] rounded-full h-2.5 mb-6 border border-[var(--border-color)]">
            <div class="bg-[var(--primary-color)] h-2.5 rounded-full transition-all duration-500" :style="{ width: progress + '%' }"></div>
        </div>

        <div class="flex flex-col gap-3">
            <label 
                v-for="habit in habits" 
                :key="habit.id"
                class="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors hover:bg-[var(--bg-color)] border border-transparent hover:border-[var(--border-color)]"
            >
                <input type="checkbox" v-model="habit.done" class="w-5 h-5 accent-[var(--primary-color)] cursor-pointer" />
                <span :class="{'line-through text-[var(--text-muted)]': habit.done}" class="text-[var(--text-color)]">
                    {{ habit.text }}
                </span>
            </label>
        </div>
    </div>
</template>
