<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { VariableSelector } from '@/components/variable-selector';

defineProps<{
  triggerCharacters?: string[];
}>();
</script>

<template>
  <div class="gedit-m-editor-variable-tree">
    <VariableSelector :on-change="() => undefined" />
  </div>
</template>
