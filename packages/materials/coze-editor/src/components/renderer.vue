<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { computed } from 'vue';
import { VueMonacoEditor } from '@guolao/vue-monaco-editor';

import { useEditor } from '../composables/use-editor';
import type { EditorAPI, EditorOptions, EditorPreset } from '../core';

defineOptions({ name: 'Renderer' });

const props = defineProps<{
  plugins?: EditorPreset[];
  options?: EditorOptions;
  width?: string | number;
  height?: string | number;
}>();

const ctx = useEditor();
const preset = computed(() => props.plugins?.[0]);
const language = computed(() => preset.value?.language ?? ctx.language.value);
const theme = computed(() => preset.value?.theme ?? ctx.theme.value);
const mergedOptions = computed(() => ({
  ...ctx.options.value,
  ...preset.value?.options,
  ...props.options,
}));

const onUpdate = (next: string) => {
  ctx.setValue(next);
};

const onMount = (monacoEditor: {
  getValue: () => string;
  setValue: (v: string) => void;
  focus: () => void;
  dispose: () => void;
}) => {
  const api: EditorAPI = {
    getValue: () => monacoEditor.getValue(),
    setValue: (v) => monacoEditor.setValue(v),
    getLanguage: () => language.value,
    focus: () => monacoEditor.focus(),
    dispose: () => monacoEditor.dispose(),
  };
  ctx.setEditor(api);
};
</script>

<template>
  <VueMonacoEditor
    :value="ctx.value.value"
    :language="language"
    :theme="theme"
    :options="mergedOptions"
    :width="props.width ?? '100%'"
    :height="props.height ?? '100%'"
    @update:value="onUpdate"
    @mount="onMount"
  />
</template>
