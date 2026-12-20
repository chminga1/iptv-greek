// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Replace with your production domain — used for canonical URLs & OpenGraph tags.
  site: 'https://www.example.com',
  // Dedicated local port: other Astro projects default to 4321, and browsers cache
  // their permanent redirects (e.g. "/" → "/en/") per host:port. A separate port
  // keeps those cached redirects from hijacking this site during development.
  server: { port: 4325 },
  // Common alternate URLs for the home page.
  redirects: {
    '/index': '/',
    '/home': '/',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
