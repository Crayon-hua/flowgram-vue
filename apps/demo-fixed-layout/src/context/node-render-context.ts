/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { inject, type InjectionKey } from 'vue';

export const NodeRenderContext: InjectionKey<Record<string, unknown>> = Symbol('NodeRenderContext');

export function useNodeRenderContext() {
  return inject(NodeRenderContext, {});
}
