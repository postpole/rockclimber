import { defineConfig } from 'vite';

export default defineConfig({
  // relative paths so the built game works from any folder or sub-path (GitHub Pages, itch.io, etc.)
  base: './',
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1000,
  },
});
