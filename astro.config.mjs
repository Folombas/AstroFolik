import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://folombas.github.io',
  base: '/AstroFolik',
  trailingSlash: 'always', // <-- Теперь все страницы ОБЯЗАТЕЛЬНО заканчиваются на /
  integrations: [vue()],
  vite: {
    plugins: [tailwindcss()],
  },
});
