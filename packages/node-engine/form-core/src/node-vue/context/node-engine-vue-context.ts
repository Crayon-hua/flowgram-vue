/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { InjectionKey } from 'vue';
import { inject, provide } from 'vue';

import { INodeEngineContext, NodeEngineContext } from '../../node';

export const NodeEngineVueContextKey: InjectionKey<INodeEngineContext> = Symbol(
  'NodeEngineVueContext'
);

export function provideNodeEngineContext(ctx: INodeEngineContext): void {
  provide(NodeEngineVueContextKey, ctx);
}

export function useNodeEngineVueContext(): INodeEngineContext {
  return inject(NodeEngineVueContextKey, NodeEngineContext.DEFAULT_JSON);
}

/** @deprecated use NodeEngineVueContextKey */
export const NodeEngineVueContext = NodeEngineVueContextKey;
