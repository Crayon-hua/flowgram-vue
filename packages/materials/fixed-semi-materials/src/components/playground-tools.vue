<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { computed } from 'vue';

import { useFixedPlaygroundTools } from '../composables/use-fixed-playground-tools';

defineOptions({ name: 'PlaygroundTools' });

const props = defineProps<{
  layoutText?: string;
}>();

const tools = useFixedPlaygroundTools();
const zoomLabel = computed(() => `${Math.floor(tools.zoom * 100)}%`);
</script>

<template>
  <div class="fg-tools">
    <label>
      <input type="checkbox" :checked="!tools.isVertical" @change="tools.changeLayout()" />
      {{ props.layoutText || 'isHorizontal' }}
    </label>
    <button type="button" title="fit view" @click="tools.fitView()">fit</button>
    <button type="button" title="zoom out" @click="tools.zoomout()">-</button>
    <button type="button" title="zoom in" @click="tools.zoomin()">+</button>
    <button type="button" title="undo" :disabled="!tools.canUndo" @click="tools.undo()">undo</button>
    <button type="button" title="redo" :disabled="!tools.canRedo" @click="tools.redo()">redo</button>
    <span>{{ zoomLabel }}</span>
  </div>
</template>
