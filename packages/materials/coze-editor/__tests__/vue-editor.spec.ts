/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { mount } from '@vue/test-utils';
import { defineComponent, h } from 'vue';

import { Editor, Renderer, useEditor } from '../src/vue';
import presetCode from '../src/preset-code';

describe('@flowgram-vue/coze-editor vue wrapper', () => {
  test('Editor + Renderer mount and expose value API', async () => {
    const Probe = defineComponent({
      setup() {
        const editor = useEditor();
        return () => h('span', { class: 'probe' }, editor.value.value);
      },
    });
    const wrapper = mount(Editor, {
      props: { defaultValue: 'const a = 1', presets: [presetCode] },
      slots: {
        default: () => [h(Renderer), h(Probe)],
      },
    });
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.probe').text()).toBe('const a = 1');
    expect((wrapper.vm as unknown as { getValue: () => string }).getValue()).toBe('const a = 1');
    wrapper.unmount();
  });
});
