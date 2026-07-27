import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  integrations: [tailwind()],

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ko', 'es'],
    routing: {
      prefixDefaultLocale: true,
    },
  },

  adapter: cloudflare()
});