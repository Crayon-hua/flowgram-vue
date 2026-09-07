<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { EditorRenderer } from '@flowgram-vue/editor';
import { ref } from 'vue';

import { type FreeLayoutPluginContext, type FreeLayoutProps } from '../preset';
import FreeLayoutEditorProvider from './free-layout-editor-provider.vue';

defineOptions({ name: 'FreeLayoutEditor' });

const props = defineProps<FreeLayoutProps>();
const providerRef = ref<FreeLayoutPluginContext | null>(null);

defineExpose({
  get playground() {
    return providerRef.value?.playground as FreeLayoutPluginContext['playground'];
  },
  get container() {
    return providerRef.value?.container as FreeLayoutPluginContext['container'];
  },
  get document() {
    return providerRef.value?.document as FreeLayoutPluginContext['document'];
  },
  get clipboard() {
    return providerRef.value?.clipboard as FreeLayoutPluginContext['clipboard'];
  },
  get selection() {
    return providerRef.value?.selection as FreeLayoutPluginContext['selection'];
  },
  get history() {
    return providerRef.value?.history as FreeLayoutPluginContext['history'];
  },
  get operation() {
    return providerRef.value?.operation as FreeLayoutPluginContext['operation'];
  },
  get tools() {
    return providerRef.value?.tools as FreeLayoutPluginContext['tools'];
  },
  get: ((identifier) => providerRef.value?.get(identifier)) as FreeLayoutPluginContext['get'],
  getAll: ((identifier) =>
    providerRef.value?.getAll(identifier) ?? []) as FreeLayoutPluginContext['getAll'],
});
</script>

<template>
  <FreeLayoutEditorProvider ref="providerRef" v-bind="props">
    <EditorRenderer>
      <slot />
    </EditorRenderer>
  </FreeLayoutEditorProvider>
</template>
