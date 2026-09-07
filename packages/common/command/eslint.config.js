/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineFlatConfig } from '@flowgram-vue/eslint-config';

export default defineFlatConfig({
  rules: {
    'no-restricted-syntax': [
      'error',
      {
        selector: 'ExportAllDeclaration',
        message:
          'Do not re-export everything from another modules, you should explicitly specify the members to be exported.',
      },
    ],
  },
});
