import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));

// Relative base keeps the site portable across GitHub Pages project paths,
// user pages and custom domains without rebuilding.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        sprightwork: resolve(root, 'sprightwork.html'),
      },
    },
  },
});
