import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Твой базовый домен GitHub Pages
  site: 'https://folombas.github.io',

  // Имя репозитория (папка, в которой будет лежать сайт)
  base: '/AstroFolik',

  integrations: [vue()],

  vite: {
    plugins: [tailwindcss()],
  },
});