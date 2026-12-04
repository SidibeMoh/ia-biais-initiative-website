import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.ai-biais-initiative.org',
  integrations: [sitemap()],
});