/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

export const fieldWrapperTs = `<script setup lang="ts">
defineProps<{
  required?: boolean;
  title?: string;
  error?: string;
  note?: string;
}>();
</script>

<template>
  <div class="field-wrapper">
    <div class="field-title">
      {{ title }}
      <p v-if="note" class="field-note">{{ note }}</p>
      <span v-if="required" class="required">*</span>
    </div>
    <slot />
    <p class="error-message">{{ error }}</p>
  </div>
</template>
`;

export const fieldWrapperCss = `.error-message {
  color: #f5222d !important;
}

.required {
  color: #f5222d !important;
  padding-left: 4px
}

.field-wrapper {
  width: 100%;
  margin-bottom: 12px;
}

.field-title {
  margin-bottom: 6px;
}

.field-note{
  color: #a3a0a0 !important;
  font-size: 12px;
  margin: 6px 0;
}
`;

export const defaultInitialDataTs = `import type { WorkflowJSON } from '@flowgram-vue/free-layout-core';

export const DEFAULT_INITIAL_DATA: WorkflowJSON = {
  nodes: [
    {
      id: 'node_0',
      type: 'custom',
      meta: {
        position: { x: 400, y: 0 },
      },
    },
  ],
  edges: [],
};`;
