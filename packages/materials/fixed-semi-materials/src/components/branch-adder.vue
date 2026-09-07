<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { nanoid } from 'nanoid';
import {
  FlowNodeRenderData,
  FlowNodeTransformData,
  FlowOperationBaseService,
  type FlowNodeEntity,
} from '@flowgram-vue/document';
import { usePlayground, useService } from '@flowgram-vue/core';

import { IconPlus } from '../assets';

defineOptions({ name: 'BranchAdder' });

const props = defineProps<{
  activated?: boolean;
  node: FlowNodeEntity;
}>();

const nodeData = props.node.firstChild?.getData<FlowNodeRenderData>(FlowNodeRenderData);
const playground = usePlayground();
const flowOperationService = useService(FlowOperationBaseService);
const isVertical = props.node.isVertical;

function addBranch() {
  const block = flowOperationService.addBlock(props.node, { id: nanoid(5) });
  setTimeout(() => {
    playground.scrollToView({
      bounds: block.getData<FlowNodeTransformData>(FlowNodeTransformData)!.bounds,
      scrollToCenter: true,
    });
  }, 10);
}
</script>

<template>
  <div
    v-if="!playground.config.readonlyOrDisabled"
    class="fg-branch-adder"
    :class="{
      'is-activated': props.activated || nodeData?.hovered,
      'is-horizontal': !isVertical,
    }"
    @mouseenter="nodeData?.toggleMouseEnter()"
    @mouseleave="nodeData?.toggleMouseLeave()"
  >
    <div class="fg-branch-hit" aria-hidden="true" @click="addBranch">
      <IconPlus />
    </div>
  </div>
</template>
