/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject, provide, ref, type InjectionKey, type Ref } from 'vue';

import type { EditorAPI, EditorLanguage, EditorOptions, EditorPreset } from '../core';

export interface EditorContextValue {
  value: Ref<string>;
  language: Ref<EditorLanguage>;
  theme: Ref<string>;
  options: Ref<EditorOptions>;
  editor: Ref<EditorAPI | null>;
  setValue: (next: string) => void;
  setEditor: (api: EditorAPI | null) => void;
}

export const EditorKey: InjectionKey<EditorContextValue> = Symbol('CozeEditor');

export function useEditor(): EditorContextValue {
  const ctx = inject(EditorKey, null);
  if (!ctx) {
    throw new Error('useEditor() must be used inside <Editor>');
  }
  return ctx;
}

/** Aligns with @coze-editor/editor/react `useInjector` — returns the Monaco editor API. */
export function useInjector(): Ref<EditorAPI | null> {
  return useEditor().editor;
}

export function provideEditor(initial: {
  defaultValue?: string;
  value?: string;
  language?: EditorLanguage;
  theme?: string;
  options?: EditorOptions;
  presets?: EditorPreset[];
  onChange?: (value: string) => void;
}): EditorContextValue {
  const preset = initial.presets?.[0];
  const value = ref(initial.value ?? initial.defaultValue ?? '');
  const language = ref<EditorLanguage>(preset?.language ?? initial.language ?? 'javascript');
  const theme = ref(preset?.theme ?? initial.theme ?? 'vs');
  const options = ref<EditorOptions>({
    automaticLayout: true,
    minimap: { enabled: false },
    ...preset?.options,
    ...initial.options,
  });
  const editor = ref<EditorAPI | null>(null);

  const ctx: EditorContextValue = {
    value,
    language,
    theme,
    options,
    editor,
    setValue(next: string) {
      value.value = next;
      initial.onChange?.(next);
    },
    setEditor(api) {
      editor.value = api;
    },
  };
  provide(EditorKey, ctx);
  return ctx;
}
