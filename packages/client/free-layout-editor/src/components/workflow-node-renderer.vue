<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { computed, type CSSProperties } from 'vue';
import clx from 'clsx';
import { WorkflowPortRender } from '@flowgram-vue/free-lines-plugin';
import {
  type WorkflowNodeEntity,
  useNodeRender,
  type WorkflowPortEntity,
} from '@flowgram-vue/free-layout-core';

defineOptions({ name: 'WorkflowNodeRenderer' });

const props = defineProps<{
  node: WorkflowNodeEntity;
  className?: string;
  style?: CSSProperties;
  portClassName?: string;
  portStyle?: CSSProperties;
  onPortClick?: (port: WorkflowPortEntity, e: MouseEvent) => void;
  /** 端口激活状态颜色 (linked/hovered) */
  portPrimaryColor?: string;
  /** 端口默认状态颜色 */
  portSecondaryColor?: string;
  /** 端口错误状态颜色 */
  portErrorColor?: string;
  /** 端口背景颜色 */
  portBackgroundColor?: string;
}>();

const nodeRender = useNodeRender(props.node);
const nodeRef = nodeRender.nodeRef;

const className = computed(() =>
  clx(props.className || '', {
    activated: nodeRender.activated,
    selected: nodeRender.selected,
  })
);

const handlePortClick = (e: MouseEvent, port: WorkflowPortEntity) => {
  props.onPortClick?.(port, e);
};

/** 锚点 mousedown 不能进节点拖拽，否则 HoverLayer 会因 isDragging 跳过拉线 */
const startNodeDrag = (e: MouseEvent | TouchEvent) => {
  const target = e.target as HTMLElement | null;
  if (target?.closest?.('.workflow-port-render')) {
    return;
  }
  nodeRender.startDrag(e);
};
</script>

<template>
  <div
    :class="className"
    :style="props.style"
    ref="nodeRef"
    @mousedown="startNodeDrag"
    @touchstart="startNodeDrag"
    @click="nodeRender.selectNode"
    @focus="nodeRender.onFocus"
    @blur="nodeRender.onBlur"
    :data-node-selected="String(nodeRender.selected)"
  >
    <slot />
  </div>
  <WorkflowPortRender
    v-for="p in nodeRender.ports"
    :key="p.id"
    :entity="p"
    :on-click="props.onPortClick ? (e: MouseEvent) => handlePortClick(e, p) : undefined"
    :class="props.portClassName"
    :style="props.portStyle"
    :primary-color="props.portPrimaryColor"
    :secondary-color="props.portSecondaryColor"
    :error-color="props.portErrorColor"
    :background-color="props.portBackgroundColor"
  />
</template>
