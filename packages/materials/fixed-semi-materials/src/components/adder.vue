<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { ref } from 'vue';
import { nanoid } from 'nanoid';
import {
  FlowNodeTransformData,
  FlowOperationBaseService,
  type FlowNodeEntity,
} from '@flowgram-vue/document';
import { usePlayground, useService } from '@flowgram-vue/core';

import { IconPlus } from '../assets';
import NodesPicker from './nodes.vue';

defineOptions({ name: 'Adder' });

const props = defineProps<{
  from: FlowNodeEntity;
  to?: FlowNodeEntity;
  hoverActivated?: boolean;
}>();

const visible = ref(false);
const playground = usePlayground();
const flowOperationService = useService(FlowOperationBaseService);

const add = (addProps: { type: string; blocks?: () => unknown }) => {
  const block = flowOperationService.addFromNode(props.from, {
    id: addProps.type + nanoid(5),
    type: addProps.type,
    blocks: addProps.blocks ? (addProps.blocks() as never) : undefined,
  });
  setTimeout(() => {
    playground.scrollToView({
      bounds: block.getData<FlowNodeTransformData>(FlowNodeTransformData)!.bounds,
      scrollToCenter: true,
    });
  }, 10);
  visible.value = false;
};

const onMouseDown = (e: MouseEvent) => e.stopPropagation();
</script>

<template>
  <div
    v-if="!playground.config.readonlyOrDisabled"
    class="fg-fixed-chrome"
    style="position: relative"
  >
    <div
      class="fg-adder-wrap"
      :class="{ 'is-hovered': props.hoverActivated }"
      @mousedown="onMouseDown"
      @click.stop="visible = !visible"
    >
      <IconPlus v-if="props.hoverActivated" />
    </div>
    <div v-if="visible" class="fg-popover" @mousedown.stop>
      <NodesPicker :on-select="add" />
    </div>
  </div>
</template>
