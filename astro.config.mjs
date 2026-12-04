import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.ai-biais-initiative.org',
  trailingSlash: 'always',
  integrations: [sitemap()],
  adapter: vercel(),
});