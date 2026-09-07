<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import type { FlowNodeEntity } from '@flowgram-vue/document';
import metadata from './metadata';

defineOptions({ name: 'NodesPicker' });

defineProps<{
  onSelect: (meta: (typeof metadata.nodes)[number]) => void;
}>();

const addings = metadata.nodes.filter((node) => node.type !== 'start');
</script>

<template>
  <div class="fg-nodes-wrap" :style="{ width: `${80 * 2 + 20}px` }">
    <div
      v-for="(n, i) in addings"
      :key="i"
      class="fg-node-wrap"
      @click="onSelect(n)"
    >
      <div style="font-size: 14px">
        <component :is="n.icon" />
      </div>
      <div class="fg-node-label">{{ n.label }}</div>
    </div>
  </div>
</template>
