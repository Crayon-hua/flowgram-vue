/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { mount } from '@vue/test-utils';

import { TypeEditor, TypeEditorColumnType } from '../src';

describe('@flowgram-vue/type-editor', () => {
  test('renders object properties as native table rows', async () => {
    const wrapper = mount(TypeEditor, {
      props: {
        mode: 'type-definition',
        viewConfigs: [
          { type: TypeEditorColumnType.Key, visible: true },
          { type: TypeEditorColumnType.Type, visible: true },
        ],
        value: {
          type: 'object',
          properties: {
            name: { type: 'string', extra: { index: 0 } },
          },
        },
      },
    });
    await wrapper.vm.$nextTick();
    expect(wrapper.find('table').exists()).toBe(true);
    expect(wrapper.text()).toContain('name');
    wrapper.unmount();
  });
});
