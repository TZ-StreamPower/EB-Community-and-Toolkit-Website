import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Relative base so the build works on any static host (GitHub Pages, Vercel, Netlify).
// Two entries: the site (index.html) and the standalone Motion Playground (motion-lab.html),
// which shares no code path with the site's pages.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'motion-lab': resolve(__dirname, 'motion-lab.html'),
      },
    },
  },
});
