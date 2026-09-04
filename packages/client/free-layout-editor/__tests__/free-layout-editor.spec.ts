/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { mount } from '@vue/test-utils';

import { FreeLayoutEditor, type FreeLayoutPluginContext } from '../src';

describe('FreeLayoutEditor', () => {
  test('mounts and exposes playground context', () => {
    const wrapper = mount(FreeLayoutEditor, {
      props: {
        initialData: { nodes: [], edges: [] },
      },
    });
    const exposed = wrapper.vm as unknown as FreeLayoutPluginContext;
    expect(wrapper.find('.gedit-playground-container').exists()).toBe(true);
    expect(exposed.playground).toBeDefined();
    expect(typeof exposed.playground.toVueComponent).toBe('function');
    expect(exposed.document).toBeDefined();
    wrapper.unmount();
  });
});
