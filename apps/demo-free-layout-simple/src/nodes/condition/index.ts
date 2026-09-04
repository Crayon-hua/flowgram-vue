/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { FlowNodeRegistry } from '@flowgram.ai/document';

import { formMeta } from './form-meta';

export const ConditionNodeRegistry: FlowNodeRegistry = {
  type: 'condition',
  meta: {
    defaultPorts: [{ type: 'input' }],
  },
  formMeta,
};
