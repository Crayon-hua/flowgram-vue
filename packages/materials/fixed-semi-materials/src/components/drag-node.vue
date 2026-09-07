<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import type { FlowNodeEntity, FlowNodeJSON } from '@flowgram-vue/document';

defineOptions({ name: 'DragNode' });

const props = defineProps<{
  dragStart?: FlowNodeEntity;
  dragJSON?: FlowNodeJSON;
  dragNodes: FlowNodeEntity[];
}>();

const dragLength = (props.dragNodes || [])
  .map((_node) =>
    _node.allCollapsedChildren.length
      ? _node.allCollapsedChildren.filter((_n) => !_n.hidden).length
      : 1
  )
  .reduce((acm, curr) => acm + curr, 0);

const label = props.dragStart?.id || props.dragJSON?.id;
</script>

<template>
  <div class="fg-drag-node">
    {{ label }}
    <template v-if="dragLength > 1">
      <div class="fg-drag-counts">{{ dragLength }}</div>
      <div
        class="fg-drag-node"
        :style="{
          position: 'absolute',
          top: '5px',
          right: '-5px',
          left: '5px',
          bottom: '-5px',
          opacity: 0.5,
        }"
      />
    </template>
  </div>
</template>
