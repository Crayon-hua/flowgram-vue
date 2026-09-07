/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { createOrUngroupValue, OperationType } from '@flowgram-vue/document';
import { PluginContext } from '@flowgram-vue/core';
import { OperationMeta } from '@flowgram-vue/history';

import { baseOperationMeta } from './base';

export const ungroupOperationMeta: OperationMeta<createOrUngroupValue, PluginContext, void> = {
  ...baseOperationMeta,
  type: OperationType.ungroup,
  inverse: op => ({ ...op, type: OperationType.createGroup }),
  getLabel: (op, _ctx) => {
    const value = op.value;
    return `Ungroup ${value.groupId}`;
  },
  getDescription: (op, _ctx) => {
    const value = op.value;
    return `Ungroup with nodes ${value.nodeIds.join(', ')}`;
  },
};
