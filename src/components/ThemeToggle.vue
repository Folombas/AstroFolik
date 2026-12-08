<script setup>
import { ref, onMounted } from 'vue';

const isDark = ref(true);

onMounted(() => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    isDark.value = currentTheme !== 'light';
});

const toggleTheme = () => {
    isDark.value = !isDark.value;
    const newTheme = isDark.value ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
};
</script>

<template>
    <button 
        @click="toggleTheme" 
        class="w-10 h-10 rounded-full flex items-center justify-center text-xl cursor-pointer transition-transform hover:scale-110"
        style="background-color: var(--surface-color); border: 1px solid var(--border-color); color: var(--text-color);"
        aria-label="Сменить тему"
    >
        {{ isDark ? '☀️' : '🌙' }}
    </button>
</template>
