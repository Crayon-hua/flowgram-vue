/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';

import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // monaco-editor 0.52 has no `main`/`exports`; Vite 7 cannot resolve the package entry in tests.
      'monaco-editor': path.resolve(dirname, './__mocks__/monaco-editor.ts'),
      '@guolao/vue-monaco-editor': path.resolve(dirname, './__mocks__/vue-monaco-editor.ts'),
    },
  },
  test: {
    globals: true,
    mockReset: false,
    environment: 'jsdom',
    setupFiles: [path.resolve(dirname, './vitest.setup.ts')],
    include: ['**/?(*.){test,spec}.?(c|m)[jt]s?(x)'],
    exclude: [
      '**/__mocks__/**',
      '**/node_modules/**',
      '**/dist/**',
      '**/lib/**',
      '**/.{idea,git,cache,output,temp}/**',
    ],
  },
});
