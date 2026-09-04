/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { Comment, h, type VNode } from 'vue';

export function createSvgVNode(
  attrs: Record<string, string | number | boolean | undefined>,
  innerHTML: string
): VNode {
  return h('svg', { ...attrs, innerHTML });
}

export function emptyVNode(): VNode {
  return h(Comment);
}
