/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { DEFAULT_SPACING, FlowNodeBaseType, type FlowNodeRegistry } from '@flowgram-vue/document';

/**
 * 根节点
 */
export const RootRegistry: FlowNodeRegistry = {
  type: FlowNodeBaseType.ROOT,
  meta: {
    spacing: DEFAULT_SPACING.NULL,
    hidden: true,
  },
  getInputPoint(transform) {
    return transform.firstChild?.inputPoint || transform.bounds.topCenter;
  },
  getOutputPoint(transform) {
    return transform.lastChild?.outputPoint || transform.bounds.bottomCenter;
  },
};
