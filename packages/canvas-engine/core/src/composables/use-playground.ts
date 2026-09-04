/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject } from 'vue';

import { PlaygroundVueRefKey } from '../vue/playground-vue-context';
import { Playground } from '../playground';

/**
 * 获取 playground
 */
export function usePlayground(): Playground {
  return inject(PlaygroundVueRefKey) as Playground;
}
