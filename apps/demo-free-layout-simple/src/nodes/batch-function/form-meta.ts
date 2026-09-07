/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { Fragment, h } from 'vue';

import { SubCanvasRender } from '@flowgram-vue/free-container-plugin';

const formHeight = 48;

export const BatchFunctionFormRender = () =>
  h(Fragment, [
    h('div', { class: 'demo-free-node-title' }, 'Batch Function'),
    h(SubCanvasRender, { offsetY: -formHeight }),
  ]);

export const formMeta = {
  render: BatchFunctionFormRender,
};
