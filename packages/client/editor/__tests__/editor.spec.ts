/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { mount } from '@vue/test-utils';

import { Editor, type EditorPluginContext } from '../src';

describe('Editor', () => {
  test('mounts PlaygroundVueRenderer and exposes plugin context', () => {
    const wrapper = mount(Editor);
    const exposed = wrapper.vm as unknown as EditorPluginContext;
    expect(wrapper.find('.gedit-playground-container').exists()).toBe(true);
    expect(exposed.playground).toBeDefined();
    expect(typeof exposed.playground.toVueComponent).toBe('function');
    expect(exposed.document).toBeDefined();
    wrapper.unmount();
  });
});
