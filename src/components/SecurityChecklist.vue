<script setup>
import { ref, computed } from 'vue';

const items = ref([
    { id: 1, text: 'У меня разные пароли для банка и почты', done: false },
    { id: 2, text: 'Я подключил двухфакторную аутентификацию (2FA)', done: false },
    { id: 3, text: 'Я не диктую коды из СМС по телефону', done: false },
    { id: 4, text: 'Я использую менеджер паролей', done: false },
    { id: 5, text: 'Я не захожу в банк через публичный Wi-Fi', done: false }
]);

const progress = computed(() => {
    const completed = items.value.filter(h => h.done).length;
    return Math.round((completed / items.value.length) * 100);
});
</script>

<template>
    <div class="bg-[var(--surface-color)] border border-[var(--border-color)] rounded-2xl p-6 my-8">
        <div class="flex justify-between items-center mb-4">
            <h3 class="text-xl font-bold m-0 text-[var(--text-color)]">Моя цифровая броня</h3>
            <span class="text-[var(--primary-color)] font-bold text-2xl">{{ progress }}%</span>
        </div>
        
        <div class="w-full bg-[var(--bg-color)] rounded-full h-2.5 mb-6 border border-[var(--border-color)]">
            <div class="bg-[var(--primary-color)] h-2.5 rounded-full transition-all duration-500" :style="{ width: progress + '%' }"></div>
        </div>

        <div class="flex flex-col gap-3">
            <label 
                v-for="item in items" 
                :key="item.id"
                class="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors hover:bg-[var(--bg-color)] border border-transparent hover:border-[var(--border-color)]"
            >
                <input type="checkbox" v-model="item.done" class="w-5 h-5 accent-[var(--primary-color)] cursor-pointer" />
                <span :class="{'line-through text-[var(--text-muted)]': item.done}" class="text-[var(--text-color)]">
                    {{ item.text }}
                </span>
            </label>
        </div>
    </div>
</template>
