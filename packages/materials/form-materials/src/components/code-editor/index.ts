/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type PropType } from 'vue';

import BaseCodeEditor from './base-code-editor.vue';
import type { CodeEditorPropsType } from './types';

export { default as BaseCodeEditor } from './base-code-editor.vue';
export type { CodeEditorPropsType } from './types';

function createLanguageEditor(
  languageId: CodeEditorPropsType['languageId'],
  displayName: string
) {
  return defineComponent({
    name: displayName,
    props: {
      value: { type: String },
      onChange: { type: Function as PropType<(value: string) => void> },
      theme: { type: String as PropType<'dark' | 'light'> },
      placeholder: { type: String },
      activeLinePlaceholder: { type: String },
      readonly: { type: Boolean, default: false },
      options: { type: Object as PropType<Record<string, unknown>> },
      mini: { type: Boolean, default: false },
    },
    setup(props, { slots }) {
      return () => h(BaseCodeEditor, { ...props, languageId }, () => slots.default?.());
    },
  });
}

export const JsonCodeEditor = createLanguageEditor('json', 'JsonCodeEditor');
export const PythonCodeEditor = createLanguageEditor('python', 'PythonCodeEditor');
export const SQLCodeEditor = createLanguageEditor('sql', 'SQLCodeEditor');
export const ShellCodeEditor = createLanguageEditor('shell', 'ShellCodeEditor');
export const TypeScriptCodeEditor = createLanguageEditor('typescript', 'TypeScriptCodeEditor');

export const CodeEditor = defineComponent({
  name: 'CodeEditor',
  props: {
    value: { type: String },
    onChange: { type: Function as PropType<(value: string) => void> },
    languageId: { type: String as PropType<CodeEditorPropsType['languageId']>, required: true },
    theme: { type: String as PropType<'dark' | 'light'> },
    placeholder: { type: String },
    activeLinePlaceholder: { type: String },
    readonly: { type: Boolean, default: false },
    options: { type: Object as PropType<Record<string, unknown>> },
    mini: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    return () => h(BaseCodeEditor, { ...props }, () => slots.default?.());
  },
});
