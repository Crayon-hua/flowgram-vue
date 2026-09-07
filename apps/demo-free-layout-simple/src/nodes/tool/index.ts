/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { FlowNodeRegistry } from '@flowgram-vue/document';

export const ToolNodeRegistry: FlowNodeRegistry = {
  type: 'tool',
  meta: {
    defaultPorts: [{ location: 'top', type: 'input' }],
  },
};
