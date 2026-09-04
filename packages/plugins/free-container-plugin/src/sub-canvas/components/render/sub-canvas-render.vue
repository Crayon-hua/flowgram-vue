<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, type CSSProperties, type VNode } from 'vue';

import { SubCanvasTips } from '../tips';
import { SubCanvasBorder } from '../border';
import { SubCanvasBackground } from '../background';
import { useNodeSize, useSyncNodeRenderSize } from '../../hooks';

defineProps<{
  offsetY?: number;
  className?: string;
  style?: CSSProperties;
  tipText?: string | VNode;
}>();

const nodeSize = useNodeSize();
const nodeHeight = computed(() => nodeSize?.height ?? 0);

useSyncNodeRenderSize(nodeSize);

const handleDragStart = (e: DragEvent) => {
  e.stopPropagation();
};
</script>

<template>
  <div
    class="sub-canvas-render"
    :class="className"
    :style="{
      height: `${nodeHeight + (offsetY ?? 0)}px`,
      ...style,
    }"
    data-flow-editor-selectable="true"
    @dragstart="handleDragStart"
  >
    <SubCanvasBorder>
      <SubCanvasBackground />
      <SubCanvasTips :tip-text="tipText" />
    </SubCanvasBorder>
  </div>
</template>

<style scoped>
.sub-canvas-render {
  width: 100%;
  height: 100%;
}
</style>
