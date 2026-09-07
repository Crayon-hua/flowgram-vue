<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { FlowNodeTransformData, type FlowNodeEntity } from '@flowgram-vue/document';

import { Ellipse } from '../assets';

defineOptions({ name: 'DragHighlightAdder' });

const props = defineProps<{
  node: FlowNodeEntity;
}>();

const getMinSize = (preWidth: number, nextWidth: number): number => {
  if (!preWidth || preWidth < 0) {
    return 0;
  }
  if (!nextWidth || nextWidth < 0) {
    return preWidth;
  }
  return Math.min(preWidth, nextWidth) || 0;
};

const transformBounds = props.node.getData<FlowNodeTransformData>(FlowNodeTransformData)?.bounds;
const isVertical = props.node.isVertical;

let barWidth = 0;
let barHeight = 0;
if (isVertical) {
  const preWidth = (transformBounds?.width || 0) - 16;
  const nextNodeBounds =
    props.node?.next?.getData<FlowNodeTransformData>(FlowNodeTransformData)?.bounds?.width;
  const nextWidth = (nextNodeBounds || 0) - 16;
  barWidth = getMinSize(preWidth, nextWidth);
  barHeight = 2;
} else {
  const preHeight = (transformBounds?.height || 0) - 16;
  const nextNodeBounds =
    props.node?.next?.getData<FlowNodeTransformData>(FlowNodeTransformData)?.bounds?.height;
  const nextHeight = (nextNodeBounds || 0) - 16;
  barWidth = 2;
  barHeight = getMinSize(preHeight, nextHeight);
}
</script>

<template>
  <div class="fg-highlight-line" :style="{ flexDirection: isVertical ? 'row' : 'column' }">
    <Ellipse />
    <div class="fg-highlight-bar" :style="{ width: `${barWidth}px`, height: `${barHeight}px` }" />
    <Ellipse />
  </div>
</template>
