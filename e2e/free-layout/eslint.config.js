/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineFlatConfig } from '@flowgram.ai/eslint-config';

export default defineFlatConfig({
  rules: {
    'no-restricted-syntax': [
      'warn',
      {
        selector: "CallExpression[callee.property.name='waitForTimeout']",
        message: 'Consider using waitForFunction instead of waitForTimeout.',
      },
    ],
  },
});
