/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';

export const CrossHair = defineComponent({
  name: 'CrossHair',
  setup() {
    return () =>
      h('div', { class: 'symbol' }, [h('div', { class: 'cross-hair' })]);
  },
});

export default CrossHair;
