// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/config/site.ts';

export default defineConfig({
  // Production URL. Used for canonical links, Open Graph, sitemap and robots.txt.
  site: site.url,
  trailingSlash: 'ignore',
  output: 'static',
  // Ready for RU / TR: add the locale here and pages under src/pages/ru, src/pages/tr
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  integrations: [
    sitemap({
      // Pages that must not appear in search results
      filter: (page) => !site.noindexPaths.some((path) => page.includes(path)),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
