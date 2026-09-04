<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { PromptEditor, type PromptEditorPropsType } from '@/components/prompt-editor';
import { EditorInputsTree } from '@/components/coze-editor-extensions';
import type { PromptEditorWithInputsProps } from './types';

defineProps<PromptEditorWithInputsProps>();
</script>

<template>
  <PromptEditor v-bind="$props">
    <EditorInputsTree :inputs-values="inputsValues" />
  </PromptEditor>
</template>
