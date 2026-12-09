import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://folombas.github.io',
  base: '/AstroFolik',
  trailingSlash: 'ignore', // <-- Игнорируем слэш на конце (фиксит 404)
  integrations: [vue()],
  vite: {
    plugins: [tailwindcss()],
  },
});
