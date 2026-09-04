<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { provideEditor } from '../composables/use-editor';
import type { EditorLanguage, EditorOptions, EditorPreset } from '../core';

defineOptions({ name: 'Editor' });

const props = withDefaults(
  defineProps<{
    defaultValue?: string;
    value?: string;
    language?: EditorLanguage;
    theme?: string;
    options?: EditorOptions;
    presets?: EditorPreset[];
  }>(),
  {
    defaultValue: '',
    language: 'javascript',
    theme: 'vs',
  }
);

const emit = defineEmits<{
  change: [value: string];
  'update:value': [value: string];
}>();

const ctx = provideEditor({
  defaultValue: props.defaultValue,
  value: props.value,
  language: props.language,
  theme: props.theme,
  options: props.options,
  presets: props.presets,
  onChange(next) {
    emit('change', next);
    emit('update:value', next);
  },
});

defineExpose({
  getValue: () => ctx.value.value,
  setValue: (next: string) => ctx.setValue(next),
  getEditor: () => ctx.editor.value,
});
</script>

<template>
  <div class="fg-coze-editor">
    <slot />
  </div>
</template>
