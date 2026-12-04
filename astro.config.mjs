import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.ai-biais-initiative.org',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});