import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5176,
    fs: {
      allow: [resolve(root, '../..')],
    },
  },
  resolve: {
    alias: {
      '@': resolve(root, 'src'),
    },
  },
});
