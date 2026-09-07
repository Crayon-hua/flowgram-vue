/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { Fragment, h } from 'vue';

import type { FlowNodeMeta, FlowNodeRegistry } from '@flowgram-vue/document';

export const ThinkingNodeRegistry: FlowNodeRegistry<FlowNodeMeta> = {
  type: 'thinking',
  meta: {
    renderKey: 'ThinkingNode',
  },
  formMeta: {
    render: () =>
      h(Fragment, [
        h('div', { class: 'thinking-placeholder', style: 'margin-bottom: 16px' }, '…'),
        h('div', { class: 'thinking-text' }, 'thinking'),
      ]),
  },
};
