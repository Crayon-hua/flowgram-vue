/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { Fragment, h } from 'vue';

import { Field } from '@flowgram-vue/form';
import type { FieldRenderProps } from '@flowgram-vue/form';
import { SubCanvasRender } from '@flowgram-vue/free-container-plugin';

const formHeight = 48;

export const LoopFormRender = () =>
  h(Fragment, [
    h(Field, { name: 'title' }, {
      default: ({ field }: FieldRenderProps<string>) =>
        h('div', { class: 'demo-free-node-title' }, field.value),
    }),
    h(SubCanvasRender, { offsetY: -formHeight }),
  ]);

export const formMeta = {
  render: LoopFormRender,
};
