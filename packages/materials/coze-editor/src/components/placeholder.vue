<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { computed } from 'vue';

import { useEditor } from '../composables/use-editor';

defineOptions({ name: 'Placeholder' });

const ctx = useEditor();
const empty = computed(() => !ctx.value.value);
</script>

<template>
  <div v-if="empty" class="fg-coze-placeholder">
    <slot />
  </div>
</template>

<style scoped>
.fg-coze-placeholder {
  position: absolute;
  inset: 0;
  pointer-events: none;
  color: #86909c;
  padding: 8px 12px;
  font-size: 13px;
}
</style>
