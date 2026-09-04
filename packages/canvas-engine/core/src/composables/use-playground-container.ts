/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { type interfaces } from 'inversify';
import { inject } from 'vue';

import { PlaygroundVueContainerKey } from '../vue/playground-vue-context';

/**
 * 获取 playground inversify container
 */
export function usePlaygroundContainer(): interfaces.Container {
  return inject(PlaygroundVueContainerKey) as interfaces.Container;
}
