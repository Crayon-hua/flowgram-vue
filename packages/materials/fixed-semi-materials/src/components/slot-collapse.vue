<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { ref, computed } from 'vue';
import {
  FlowNodeRenderData,
  FlowNodeTransformData,
  type FlowNodeEntity,
} from '@flowgram-vue/document';

import Collapse from './collapse.vue';

defineOptions({ name: 'SlotCollapse' });

const props = defineProps<{
  node: FlowNodeEntity;
}>();

const hoverActivated = ref(false);
const icon = props.node.firstChild!;
const iconActivated = icon.getData(FlowNodeRenderData).activated;
const iconHeight = icon.getData(FlowNodeTransformData).size.height;
const isChildVisible = computed(
  () => props.node.collapsed || hoverActivated.value || iconActivated
);
</script>

<template>
  <div
    :style="{
      width: '30px',
      height: `${iconHeight || 100}px`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }"
    @mouseenter="hoverActivated = true"
    @mouseleave="hoverActivated = false"
  >
    <Collapse
      v-if="isChildVisible"
      :style="
        !props.node.collapsed
          ? { transform: props.node.isVertical ? 'rotate(-90deg)' : 'rotate(90deg)' }
          : {}
      "
      :node="props.node"
      :activate-node="icon"
      :collapse-node="props.node"
      :hover-activated="hoverActivated"
    />
  </div>
</template>
