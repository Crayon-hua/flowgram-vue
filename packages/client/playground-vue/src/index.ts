/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import 'reflect-metadata';

/* 核心 模块导出 */
export { useRefresh, Emitter, Event, Disposable } from '@flowgram-vue/utils';
export * from '@flowgram-vue/core';

export { usePlaygroundTools } from './composables';
export type { PlaygroundTools, PlaygroundToolsPropsType } from './composables';
export {
  PlaygroundVue,
  PlaygroundVueContent,
  type PlaygroundVueContentProps,
  type PlaygroundRef,
} from './components';
export {
  createPlaygroundVuePreset,
  type PlaygroundVueProps,
  type BackgroundLayerOptions,
  type ShortcutsRegistry,
} from './preset';
