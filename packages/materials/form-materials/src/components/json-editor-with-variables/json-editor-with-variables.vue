<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { I18n } from '@flowgram-vue/i18n';

import { EditorVariableTree, EditorVariableTagInject } from '@/components/coze-editor-extensions';
import { JsonCodeEditor, type CodeEditorPropsType } from '@/components/code-editor';
import type { JsonEditorWithVariablesProps } from './types';

defineProps<JsonEditorWithVariablesProps>();
</script>

<template>
  <JsonCodeEditor
    :active-line-placeholder="activeLinePlaceholder || I18n.t(`Press '@' to Select variable`)"
    v-bind="$props"
  >
    <EditorVariableTree :trigger-characters="['@']" />
    <EditorVariableTagInject />
  </JsonCodeEditor>
</template>
