<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, type VNode } from 'vue';

import type { FgTreeNode } from './types';

defineOptions({ name: 'FgTreeNodes' });

defineProps<{
  nodes?: FgTreeNode[];
}>();

const emit = defineEmits<{
  pick: [node: FgTreeNode];
}>();

const renderIcon = (icon?: VNode | string) => {
  if (!icon) {
    return null;
  }
  if (typeof icon === 'string') {
    return h('img', { src: icon, width: 12, height: 12, alt: '', style: 'margin-right: 4px' });
  }
  return icon;
};
</script>

<template>
  <div>
    <div v-for="node in nodes || []" :key="node.key">
      <button
        type="button"
        class="fg-tree-node"
        :class="{ disabled: node.disabled }"
        :disabled="node.disabled"
        @click="emit('pick', node)"
      >
        <component :is="() => renderIcon(node.icon)" />
        <span>{{ node.label }}</span>
      </button>
      <div v-if="node.children?.length" class="fg-tree-children">
        <FgTreeNodes :nodes="node.children" @pick="emit('pick', $event)" />
      </div>
    </div>
  </div>
</template>
