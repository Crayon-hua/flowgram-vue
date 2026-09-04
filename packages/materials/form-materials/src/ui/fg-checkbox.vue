<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

defineProps<{
  checked?: boolean;
  disabled?: boolean;
}>();

const emit = defineEmits<{
  change: [checked: boolean];
}>();
</script>

<template>
  <input
    class="fg-checkbox"
    type="checkbox"
    :checked="checked"
    :disabled="disabled"
    @change="emit('change', ($event.target as HTMLInputElement).checked)"
  />
</template>
