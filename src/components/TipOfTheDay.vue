<script setup>
import { ref, onMounted } from 'vue';

const tips = [
    "Записывайте каждую трату. Даже 50 рублей за кофе — это часть бюджета.",
    "Перед любой незапланированной покупкой подождите 24 часа.",
    "Используйте кэшбэк-карты для базовых покупок.",
    "Отключите автоматические подписки, которые не используете.",
    "Заведите отдельный конверт или счет для подушки безопасности.",
    "Покупайте продукты по списку и на сытый желудок.",
    "Проверяйте цену за килограмм, а не за упаковку."
];

const currentTip = ref('');

onMounted(() => {
    const randomIndex = Math.floor(Math.random() * tips.length);
    currentTip.value = tips[randomIndex];
});
</script>

<template>
    <div class="bg-[var(--surface-color)] border border-[var(--border-color)] rounded-2xl p-6 my-8 relative overflow-hidden">
        <div class="absolute top-0 left-0 w-1 h-full bg-[var(--primary-color)]"></div>
        <h3 class="text-sm font-bold text-[var(--primary-color)] uppercase tracking-wider mb-2">Совет дня</h3>
        <p v-if="currentTip" class="text-lg text-[var(--text-color)] m-0 italic">"{{ currentTip }}"</p>
        <p v-else class="text-[var(--text-muted)]">Загрузка...</p>
    </div>
</template>
