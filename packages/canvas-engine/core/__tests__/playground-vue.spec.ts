/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';
import { mount } from '@vue/test-utils';

import { PlaygroundVueProvider, PlaygroundVueRenderer } from '../src';

describe('PlaygroundVue', () => {
  test('expose plugin context', () => {
    const wrapper = mount(PlaygroundVueProvider, {
      slots: {
        default: () => h(PlaygroundVueRenderer, null, { default: () => h('div') }),
      },
    });
    expect((wrapper.vm as any).playground).toBeDefined();
    wrapper.unmount();
  });
});
