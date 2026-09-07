/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { createOrUngroupValue, OperationType } from '@flowgram-vue/document';
import { PluginContext } from '@flowgram-vue/core';
import { OperationMeta } from '@flowgram-vue/history';

import { baseOperationMeta } from './base';

export const createGroupOperationMeta: OperationMeta<createOrUngroupValue, PluginContext, void> = {
  ...baseOperationMeta,
  type: OperationType.createGroup,
  inverse: op => ({ ...op, type: OperationType.ungroup }),
  getLabel: (op, _ctx) => {
    const value = op.value;
    return `Create group ${value.groupId} from ${value.targetId}`;
  },
  getDescription: (op, _ctx) => {
    const value = op.value;
    return `Create group with nodes ${value.nodeIds.join(', ')}`;
  },
};
