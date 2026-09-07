<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import {
  FlowNodeEntity,
  FlowNodeRenderData,
  FlowNodeTransformData,
} from '@flowgram-vue/document';
import { usePlayground } from '@flowgram-vue/core';
import type { CSSProperties } from 'vue';

import { Arrow } from '../assets';

defineOptions({ name: 'Collapse' });

const props = defineProps<{
  node: FlowNodeEntity;
  collapseNode: FlowNodeEntity;
  activateNode?: FlowNodeEntity;
  forceVisible?: boolean;
  hoverActivated?: boolean;
  style?: CSSProperties;
}>();

const playground = usePlayground();
const activateData = props.activateNode?.getData(FlowNodeRenderData);
const transform = props.collapseNode.getData(FlowNodeTransformData);

const scrollToActivateNode = () => {
  setTimeout(() => {
    playground.config.scrollToView({
      position: props.activateNode?.getData(FlowNodeTransformData)?.outputPoint,
      scrollToCenter: true,
    });
  }, 100);
};

const collapseBlock = () => {
  if (!transform) {
    return;
  }
  transform.collapsed = true;
  activateData?.toggleMouseLeave();
  scrollToActivateNode();
};

const openBlock = () => {
  if (!transform) {
    return;
  }
  transform.collapsed = false;
  scrollToActivateNode();
};

const childCount = transform
  ? transform.collapsed
    ? props.collapseNode.allCollapsedChildren.filter(
        (child) => !child.hidden && child !== props.activateNode
      ).length
    : 0
  : 0;

const circleColor = '#fff';
const color = props.hoverActivated ? '#82A7FC' : '#BBBFC4';
</script>

<template>
  <div
    v-if="transform"
    class="fg-collapse"
    :class="{
      'is-hovered': props.hoverActivated,
      'is-horizontal-collapse': !props.activateNode?.isVertical && !transform.collapsed,
    }"
    aria-hidden="true"
    :style="props.style"
    @click="transform.collapsed ? openBlock() : collapseBlock()"
  >
    <template v-if="transform.collapsed">{{ childCount }}</template>
    <Arrow v-else :color="color" :circle-color="circleColor" />
  </div>
</template>
