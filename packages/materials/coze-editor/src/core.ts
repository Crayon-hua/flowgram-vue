/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

export type EditorLanguage =
  | 'javascript'
  | 'typescript'
  | 'json'
  | 'python'
  | 'shell'
  | 'sql'
  | 'plaintext'
  | string;

export interface EditorOptions {
  fontSize?: number;
  readOnly?: boolean;
  minimap?: { enabled?: boolean };
  lineNumbers?: 'on' | 'off' | 'relative';
  wordWrap?: 'on' | 'off' | 'wordWrapColumn' | 'bounded';
  tabSize?: number;
  automaticLayout?: boolean;
  [key: string]: unknown;
}

export interface EditorPreset {
  language: EditorLanguage;
  theme?: string;
  options?: EditorOptions;
}

export interface EditorAPI {
  getValue: () => string;
  setValue: (value: string) => void;
  getLanguage: () => EditorLanguage;
  focus: () => void;
  dispose: () => void;
}

export function createPreset(partial: Partial<EditorPreset> & { language: EditorLanguage }): EditorPreset {
  const { options, ...rest } = partial;
  return {
    theme: 'vs',
    ...rest,
    options: {
      automaticLayout: true,
      minimap: { enabled: false },
      ...options,
    },
  };
}

export const api = {
  createPreset,
};
