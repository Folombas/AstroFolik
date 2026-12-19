import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';
import ux from './src/ux/integration.mjs';

export default defineConfig({
  site: 'https://folombas.github.io',
  base: '/AstroFolik',
  trailingSlash: 'always', // <-- Теперь все страницы ОБЯЗАТЕЛЬНО заканчиваются на /
  integrations: [vue(), ux()],
  vite: {
    plugins: [tailwindcss()],
  },
});
