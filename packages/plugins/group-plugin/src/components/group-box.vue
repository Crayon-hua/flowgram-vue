<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, watch, type CSSProperties } from 'vue';

import type { Rectangle } from '@flowgram-vue/utils';
import { FlowGroupController, type FlowNodeEntity } from '@flowgram-vue/document';

import { useHover } from '../composables/use-hover';

const props = defineProps<{
  groupNode: FlowNodeEntity;
  backgroundStyle?: (groupController: FlowGroupController) => CSSProperties;
}>();

const groupController = computed(() => FlowGroupController.create(props.groupNode));
const { hover, elRef } = useHover();

const positionStyle = computed<CSSProperties>(() => {
  const bounds: Rectangle | undefined = groupController.value?.bounds;
  if (!bounds) {
    return {};
  }
  return {
    position: 'absolute',
    left: bounds.left,
    top: bounds.top,
    width: bounds.width,
    height: bounds.height,
  };
});

const defaultBackgroundStyle = computed<CSSProperties>(() => ({
  borderRadius: 10,
  zIndex: -1,
  outline: `${hover.value ? 2 : 1}px solid rgb(97, 69, 211)`,
  backgroundColor: 'rgb(236 233 247)',
}));

const backgroundStyle = computed(() =>
  props.backgroundStyle && groupController.value
    ? props.backgroundStyle(groupController.value)
    : defaultBackgroundStyle.value
);

watch(hover, (value) => {
  if (groupController.value) {
    groupController.value.hovered = value;
  }
});
</script>

<template>
  <div
    v-if="groupController && !groupController.collapsed"
    class="gedit-group-box"
    :data-group-id="groupNode.id"
  >
    <div
      ref="elRef"
      class="gedit-group-background"
      :style="{ ...positionStyle, ...backgroundStyle }"
    />
  </div>
</template>
