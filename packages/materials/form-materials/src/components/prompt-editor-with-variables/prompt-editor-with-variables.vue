<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { PromptEditor, type PromptEditorPropsType } from '@/components/prompt-editor';
import { EditorVariableTree, EditorVariableTagInject } from '@/components/coze-editor-extensions';
import type { PromptEditorWithVariablesProps } from './types';

defineProps<PromptEditorWithVariablesProps>();
</script>

<template>
  <PromptEditor v-bind="$props">
    <EditorVariableTree />
    <EditorVariableTagInject />
  </PromptEditor>
</template>
