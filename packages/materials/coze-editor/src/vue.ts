/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 *
 * Vue wrapper aligned with `@coze-editor/editor/react`:
 *   Editor (provider), Renderer, Placeholder, useEditor, useInjector
 */

export { default as Editor } from './components/editor.vue';
export { default as Renderer } from './components/renderer.vue';
export { default as Placeholder } from './components/placeholder.vue';
export { useEditor, useInjector, EditorKey } from './composables/use-editor';
export type { EditorContextValue } from './composables/use-editor';
