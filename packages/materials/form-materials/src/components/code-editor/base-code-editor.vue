<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed } from 'vue';
import { Editor, Placeholder, Renderer } from '@flowgram-vue/coze-editor';

import type { CodeEditorPropsType } from './types';

import './styles.css';

const props = withDefaults(defineProps<CodeEditorPropsType>(), {
  languageId: 'python',
  theme: 'light',
});

const monacoTheme = computed(() => (props.theme === 'dark' ? 'vs-dark' : 'vs'));
const editorOptions = computed(() => ({
  readOnly: props.readonly,
  lineNumbers: props.mini ? ('off' as const) : ('on' as const),
  minimap: { enabled: false },
  ...(props.options || {}),
}));
const hint = computed(() => props.placeholder || props.activeLinePlaceholder);
const editorHeight = computed(() => (props.mini ? '24px' : '120px'));
</script>

<template>
  <div class="gedit-m-code-editor-container" :class="{ mini: props.mini }" :style="props.style">
    <Editor
      :value="props.value"
      :language="props.languageId"
      :theme="monacoTheme"
      :options="editorOptions"
      @change="props.onChange"
    >
      <Renderer :height="editorHeight" />
      <Placeholder v-if="hint">{{ hint }}</Placeholder>
      <slot />
    </Editor>
  </div>
</template>
