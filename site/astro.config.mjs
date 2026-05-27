import { defineConfig } from 'astro/config';

// JPJ Fix — Puerto Rico custom cabinetry & carpentry, serving PR + US mainland.
// Bilingual: Spanish (default, PR-first) and English (mainland).
export default defineConfig({
  site: 'https://jpjfix.com',
  redirects: {
    '/': '/es/',
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
