import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.adamlittle.studio',
  trailingSlash: 'ignore',
  // GitHub Pages can't send real redirects, so Astro writes a small page that forwards visitors.
  redirects: {
    '/ux-consulting': '/design-consulting',
  },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/ux-consulting') }),
  ],
});
