// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://ponyexpressmallorca.com',
  // URLs antiguas en español. GitHub Pages no lee netlify.toml, así que se generan como páginas de redirección.
  redirects: {
    '/galeria': '/gallery/',
    '/en/galeria': '/en/gallery/',
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-ES',
          en: 'en-GB',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});