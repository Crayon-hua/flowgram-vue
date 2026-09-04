<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { CSSProperties, VNode } from 'vue';

defineProps<{
  disabled?: boolean;
  icon?: VNode;
  style?: CSSProperties;
}>();

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();
</script>

<template>
  <button
    type="button"
    class="fg-icon-btn"
    :disabled="disabled"
    :style="style"
    @click="emit('click', $event)"
  >
    <component :is="icon" v-if="icon" />
    <slot />
  </button>
</template>
