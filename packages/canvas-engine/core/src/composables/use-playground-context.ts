/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject } from 'vue';

import { PlaygroundVueContextKey } from '../vue/playground-vue-context';

/**
 * 获取 playground context 数据
 */
export function usePlaygroundContext<T>(): T {
  return inject(PlaygroundVueContextKey) as T;
}
