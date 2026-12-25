// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Production domain — used for canonical URLs, hreflang, OpenGraph and the sitemap.
  // No "www": the canonical host is the apex domain.
  site: 'https://mygreekiptv.com',

  // Dedicated local port, so cached redirects from other local Astro projects
  // cannot hijack this site during development.
  server: { port: 4325 },

  // "/" is a real page (src/pages/index.astro) that redirects to /en/ without
  // looking at the visitor's browser language. The old "/index" and "/home"
  // rules pointed at the pre-bilingual structure and would now chain through
  // "/" to "/en/", so they are gone.

  vite: {
    plugins: [tailwindcss()],
  },
});
