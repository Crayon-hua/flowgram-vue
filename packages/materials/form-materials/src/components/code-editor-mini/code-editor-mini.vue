<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { CodeEditor, type CodeEditorPropsType } from '@/components/code-editor';

defineProps<CodeEditorPropsType>();
</script>

<template>
  <div class="gedit-m-code-editor-mini">
    <CodeEditor v-bind="{ ...$props, mini: true }" />
  </div>
</template>
