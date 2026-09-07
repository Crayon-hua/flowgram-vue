<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import { delay, type Disposable, type Rectangle } from '@flowgram-vue/utils';
import {
  FlowDocument,
  FlowGroupController,
  FlowNodeEntity,
  FlowNodeRenderData,
} from '@flowgram-vue/document';
import { useEntityFromContext, useService } from '@flowgram-vue/core';

import type { IGroupBoxHeader, IGroupNode } from '../type';

const props = defineProps<{
  groupNode: FlowNodeEntity;
  GroupNode: IGroupNode;
  GroupBoxHeader: IGroupBoxHeader;
}>();

function useCurrentDomNode(): HTMLDivElement {
  const entity = useEntityFromContext<FlowNodeEntity>();
  const renderData = entity.getData<FlowNodeRenderData>(FlowNodeRenderData);
  return renderData.node;
}

const container = useCurrentDomNode();
const document = useService<FlowDocument>(FlowDocument);
const groupController = computed(() => FlowGroupController.create(props.groupNode));

const renderKey = ref(0);
const rendering = ref(true);
const collapsedCache = ref(groupController.value?.collapsed ?? false);
let disposer: Disposable | undefined;

async function rerender() {
  rendering.value = true;
  renderKey.value += 1;
  await delay(50);
  renderKey.value += 1;
  rendering.value = false;
}

onMounted(() => {
  disposer = document.renderTree.onTreeChange(() => {
    if (groupController.value?.collapsed !== collapsedCache.value) {
      collapsedCache.value = groupController.value?.collapsed ?? false;
      void rerender();
    }
  });

  if (groupController.value && !groupController.value.collapsed) {
    void rerender();
  }
});

onBeforeUnmount(() => {
  disposer?.dispose();
});

watch(
  [() => groupController.value?.collapsed, rendering],
  () => {
    const controller = groupController.value;
    if (!controller) {
      return;
    }
    if (controller.collapsed) {
      Object.assign(container.style, {
        display: 'block',
        zIndex: '0',
        width: 'auto',
        height: 'auto',
      });
      return;
    }
    if (!rendering.value) {
      const bounds: Rectangle = controller.bounds;
      Object.assign(container.style, {
        width: `${bounds.width}px`,
      });
    }
  },
  { immediate: true }
);
</script>

<template>
  <component
    :is="GroupNode"
    v-if="groupController && groupController.collapsed"
    :key="renderKey"
    :group-node="groupNode"
    :group-controller="groupController"
  />
  <component
    :is="GroupBoxHeader"
    v-else-if="groupController && !rendering"
    :key="renderKey"
    :group-controller="groupController"
    :group-node="groupNode"
  />
</template>
