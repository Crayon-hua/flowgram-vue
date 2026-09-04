/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, onMounted } from 'vue';
import { mount } from '@vue/test-utils';

import { useRefresh } from './use-refresh';

it('refresh nested', async () => {
  let comp1RenderTimes = 0;
  let comp2RenderTimes = 0;
  const Comp1 = defineComponent({
    setup() {
      const refresh = useRefresh();
      onMounted(() => {
        refresh();
      });
      return () => {
        comp1RenderTimes++;
        return h('div');
      };
    },
  });
  const Comp2 = defineComponent({
    setup() {
      const refresh = useRefresh();
      onMounted(() => {
        refresh();
      });
      return () => {
        comp2RenderTimes++;
        return h('div', [h(Comp1)]);
      };
    },
  });
  mount(Comp2);
  await Promise.resolve();
  expect(comp1RenderTimes).toEqual(2);
  expect(comp2RenderTimes).toEqual(2);
});
