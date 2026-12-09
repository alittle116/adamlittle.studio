import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// While the site lives at alittle116.github.io/adamlittle.studio, the publish workflow sets
// BASE_PATH=/adamlittle.studio. Once www.adamlittle.studio is connected, remove BASE_PATH there.
const base = process.env.BASE_PATH || '/';
const prefix = base === '/' ? '' : base.replace(/\/$/, '');

export default defineConfig({
  site: 'https://www.adamlittle.studio',
  base,
  trailingSlash: 'ignore',
  // GitHub Pages can't send real redirects, so Astro writes a small page that forwards visitors.
  redirects: {
    '/ux-consulting': `${prefix}/design-consulting`,
    '/design-consulting/renewable-energy': `${prefix}/design-consulting/clean-energy-access`,
    '/design-consulting/grid-alternatives': `${prefix}/design-consulting/clean-energy-access`,
  },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/ux-consulting') && !page.includes('/renewable-energy') && !page.includes('/grid-alternatives') }),
  ],
});
