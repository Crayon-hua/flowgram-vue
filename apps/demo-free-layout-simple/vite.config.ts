/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [vue()],
  server: {
    port: 5174,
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
