<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { computed } from 'vue';
import { usePlayground } from '@flowgram-vue/core';
import { FlowDragLayer } from '@flowgram-vue/renderer';
import type { FlowNodeEntity } from '@flowgram-vue/document';

defineOptions({ name: 'DraggingAdder' });

const props = defineProps<{
  from?: FlowNodeEntity;
}>();

const playground = usePlayground();
const layer = playground.getLayer(FlowDragLayer);

const canShow = computed(() => {
  if (!layer) {
    return false;
  }
  if (
    layer.options.canDrop &&
    !layer.options.canDrop({
      dragNodes: layer.dragEntities || [],
      dropNode: props.from as FlowNodeEntity,
      isBranch: false,
    })
  ) {
    return false;
  }
  return true;
});
</script>

<template>
  <div v-if="canShow" class="fg-dragging-adder" />
</template>
