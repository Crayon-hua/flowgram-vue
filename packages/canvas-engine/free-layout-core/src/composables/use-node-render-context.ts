/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject, type InjectionKey } from 'vue';

import { NodeRenderReturnType } from './typings';

export const NodeRenderContextKey: InjectionKey<NodeRenderReturnType> =
  Symbol('NodeRenderContext');

/** @deprecated 使用 NodeRenderContextKey */
export const NodeRenderContext = NodeRenderContextKey;

export function useNodeRenderContext(): NodeRenderReturnType {
  return inject(NodeRenderContextKey, {} as NodeRenderReturnType);
}
