import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.dhvinyl.com',
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
