<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount, onMounted, ref } from 'vue';

import type { PositionSchema } from '@flowgram-vue/utils';

const props = defineProps<{
  onSelect: (nodeType: string | undefined) => void;
  position: PositionSchema;
}>();

const panelRef = ref<HTMLDivElement | null>(null);

const handleClickOutside = (event: MouseEvent) => {
  if (panelRef.value && !panelRef.value.contains(event.target as Node)) {
    props.onSelect(undefined);
  }
};

onMounted(() => {
  document.addEventListener('mousedown', handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleClickOutside);
});
</script>

<template>
  <div
    ref="panelRef"
    class="node-panel-container"
    data-flow-editor-selectable="false"
    :style="{
      position: 'absolute',
      zIndex: 9999,
      top: `${position.y}px`,
      left: `${position.x}px`,
    }"
  >
    <slot />
  </div>
</template>
