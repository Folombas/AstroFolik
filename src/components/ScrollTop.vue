<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
const visible = ref(false);
const progress = ref(0);
const onScroll = () => {
  const y = window.scrollY;
  visible.value = y > 300;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = h > 0 ? (y / h) * 100 : 0;
};
onMounted(() => window.addEventListener('scroll', onScroll));
onUnmounted(() => window.removeEventListener('scroll', onScroll));
</script>
<template>
  <div class="fixed top-0 left-0 h-1 bg-[var(--primary-color)] transition-all" :style="{ width: progress + '%' }"></div>
  <button v-if="visible" @click="window.scrollTo({ top: 0, behavior: 'smooth' })"
    class="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[var(--primary-color)] text-[var(--primary-text)] font-bold shadow-lg">
    ↑
  </button>
</template>
