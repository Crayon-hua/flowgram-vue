<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, onBeforeUnmount, onMounted, ref, type VNode } from 'vue';

import FgTreeNodes from './fg-tree-nodes.vue';
import type { FgTreeNode } from './types';
import { IconChevronDown } from './icons';

const props = withDefaults(
  defineProps<{
    treeData?: FgTreeNode[];
    value?: string;
    disabled?: boolean;
    placeholder?: string;
    error?: boolean;
    triggerRender?: () => VNode;
  }>(),
  { treeData: () => [] }
);

const emit = defineEmits<{
  change: [value: string[] | undefined, node?: FgTreeNode];
}>();

const open = ref(false);
const rootRef = ref<HTMLElement | null>(null);

const findNode = (nodes: FgTreeNode[], key: string | undefined): FgTreeNode | undefined => {
  if (!key) {
    return undefined;
  }
  for (const node of nodes) {
    if (node.key === key || node.value === key) {
      return node;
    }
    const child = findNode(node.children || [], key);
    if (child) {
      return child;
    }
  }
  return undefined;
};

const selected = computed(() => findNode(props.treeData, props.value));

const onDocClick = (event: MouseEvent) => {
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    open.value = false;
  }
};

onMounted(() => document.addEventListener('mousedown', onDocClick));
onBeforeUnmount(() => document.removeEventListener('mousedown', onDocClick));

const pick = (node: FgTreeNode) => {
  if (node.disabled) {
    return;
  }
  emit('change', node.keyPath || node.key.split('.'), node);
  open.value = false;
};
</script>

<template>
  <div ref="rootRef" class="fg-tree-select" :class="{ error }">
    <div
      class="fg-tree-select-trigger"
      :class="{ disabled }"
      @click="!disabled && (open = !open)"
    >
      <slot name="selected" :option="selected">
        <component :is="triggerRender" v-if="triggerRender" />
        <span v-else-if="selected" class="fg-tree-select-value">{{ selected.label }}</span>
        <span v-else class="fg-tree-select-placeholder">{{ placeholder }}</span>
      </slot>
      <IconChevronDown />
    </div>
    <div v-if="open" class="fg-tree-select-dropdown">
      <FgTreeNodes :nodes="treeData" @pick="pick" />
    </div>
  </div>
</template>
