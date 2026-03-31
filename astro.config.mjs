import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://cprvling.github.io',
  base: '/test01',
  integrations: [sitemap()],
  output: 'static',
});
