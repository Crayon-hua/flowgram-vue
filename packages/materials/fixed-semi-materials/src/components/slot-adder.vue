<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { nanoid } from 'nanoid';
import {
  FlowDocument,
  FlowNodeRenderData,
  type FlowNodeEntity,
} from '@flowgram-vue/document';
import { useService } from '@flowgram-vue/core';

import { IconPlus } from '../assets';

defineOptions({ name: 'SlotAdder' });

const props = defineProps<{
  node: FlowNodeEntity;
}>();

const nodeData = props.node.firstChild?.getData<FlowNodeRenderData>(FlowNodeRenderData);
const document = useService(FlowDocument) as FlowDocument;

function addPort() {
  document.addNode({
    id: nanoid(5),
    type: 'custom',
    parent: props.node,
  });
}
</script>

<template>
  <div
    class="fg-slot-adder"
    @mouseenter="nodeData?.toggleMouseEnter()"
    @mouseleave="nodeData?.toggleMouseLeave()"
  >
    <button type="button" class="fg-native-btn" @click="addPort">
      <IconPlus />
    </button>
  </div>
</template>
