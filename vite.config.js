import { defineConfig } from 'vite'

// Vanilla JS single-page app. index.html at the root is the entry point;
// anything in /public is served at the site root (so /images/foo.jpg works).
export default defineConfig({
  server: { open: true },
})
