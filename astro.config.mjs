import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lesunline.fr',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});
