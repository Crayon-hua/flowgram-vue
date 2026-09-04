/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';

export const VueMonacoEditor = defineComponent({
  name: 'VueMonacoEditor',
  props: {
    value: { type: String, default: '' },
    language: { type: String, default: 'javascript' },
    theme: { type: String, default: 'vs' },
    options: { type: Object, default: () => ({}) },
    width: { type: [String, Number], default: '100%' },
    height: { type: [String, Number], default: '100%' },
  },
  emits: ['update:value', 'mount', 'change'],
  setup(props, { emit }) {
    return () =>
      h('textarea', {
        class: 'monaco-mock',
        value: props.value,
        onInput: (e: Event) => emit('update:value', (e.target as HTMLTextAreaElement).value),
      });
  },
});

export const loader = { config: () => undefined };

export default VueMonacoEditor;
