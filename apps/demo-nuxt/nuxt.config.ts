/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineNuxtConfig } from 'nuxt/config';

const root = dirname(fileURLToPath(import.meta.url));

export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2025-01-01',
  css: ['~/src/editor/style/index.css'],
  alias: {
    '@runtime': resolve(root, 'src/runtime'),
    '@editor': resolve(root, 'src/editor'),
  },
  vite: {
    server: {
      fs: {
        allow: [resolve(root, '../..')],
      },
    },
  },
  typescript: {
    strict: false,
  },
});
