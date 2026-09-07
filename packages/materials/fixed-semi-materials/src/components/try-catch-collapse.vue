<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { ref, computed } from 'vue';
import {
  FlowNodeEntity,
  FlowNodeRenderData,
  FlowNodeTransformData,
} from '@flowgram-vue/document';
import { FlowRendererRegistry, FlowTextKey, useBaseColor } from '@flowgram-vue/renderer';
import { usePlayground } from '@flowgram-vue/core';

import { IconChevronLeft } from '../assets';

defineOptions({ name: 'TryCatchCollapse' });

const props = defineProps<{
  node: FlowNodeEntity;
}>();

const { baseColor, baseActivatedColor } = useBaseColor();
const playground = usePlayground();
const activateData = props.node.getData(FlowNodeRenderData)!;
const transform = props.node.getData(FlowNodeTransformData)!;
const hoverActivated = ref(false);

const width = transform?.parent
  ? transform.inputPoint.x - transform.parent.inputPoint.x
  : 0;

const catchText = computed(() =>
  props.node.getService(FlowRendererRegistry).getText(FlowTextKey.CATCH_TEXT)
);

const scrollToActivateNode = () => {
  setTimeout(() => {
    playground.config.scrollToView({
      position: props.node?.getData(FlowNodeTransformData)?.inputPoint,
      scrollToCenter: true,
    });
  }, 100);
};

const collapseBlock = () => {
  transform.collapsed = true;
  activateData.activated = false;
  scrollToActivateNode();
};

const openBlock = () => {
  transform.collapsed = false;
  scrollToActivateNode();
};

const handleMouseEnter = () => {
  hoverActivated.value = true;
  activateData.activated = true;
};

const handleMouseLeave = () => {
  hoverActivated.value = false;
  activateData.activated = false;
};

const childCount = computed(
  () =>
    props.node.allCollapsedChildren.filter((child) => !child.hidden && child !== props.node)
      .length
);

const badgeBg = computed(() =>
  hoverActivated.value || activateData.lineActivated ? baseActivatedColor : baseColor
);
</script>

<template>
  <div
    v-if="transform && transform.parent"
    :style="{
      width: `${width}px`,
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6px',
    }"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div
      :data-label-id="props.labelId"
      :style="{
        fontSize: '12px',
        color: hoverActivated || activateData.lineActivated ? baseActivatedColor : baseColor,
        textAlign: 'center',
        whiteSpace: 'nowrap',
        backgroundColor: 'var(--g-editor-background)',
        lineHeight: '20px',
      }"
    >
      {{ catchText }}
    </div>
    <div
      v-if="transform.collapsed"
      class="fg-collapse is-hovered"
      :style="{ background: badgeBg }"
      aria-hidden="true"
      @click="openBlock"
    >
      {{ childCount }}
    </div>
    <div
      v-else-if="hoverActivated"
      class="fg-collapse is-hovered"
      :style="{ background: baseActivatedColor }"
      aria-hidden="true"
      @click="collapseBlock"
    >
      <IconChevronLeft />
    </div>
  </div>
</template>
