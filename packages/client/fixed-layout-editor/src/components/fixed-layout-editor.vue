<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { EditorRenderer } from '@flowgram-vue/editor';
import { ref } from 'vue';

import { type FixedLayoutPluginContext, type FixedLayoutProps } from '../preset';
import FixedLayoutEditorProvider from './fixed-layout-editor-provider.vue';

defineOptions({ name: 'FixedLayoutEditor' });

const props = defineProps<FixedLayoutProps>();
const providerRef = ref<FixedLayoutPluginContext | null>(null);

defineExpose({
  get playground() {
    return providerRef.value?.playground as FixedLayoutPluginContext['playground'];
  },
  get container() {
    return providerRef.value?.container as FixedLayoutPluginContext['container'];
  },
  get document() {
    return providerRef.value?.document as FixedLayoutPluginContext['document'];
  },
  get operation() {
    return providerRef.value?.operation as FixedLayoutPluginContext['operation'];
  },
  get clipboard() {
    return providerRef.value?.clipboard as FixedLayoutPluginContext['clipboard'];
  },
  get selection() {
    return providerRef.value?.selection as FixedLayoutPluginContext['selection'];
  },
  get history() {
    return providerRef.value?.history as FixedLayoutPluginContext['history'];
  },
  get tools() {
    return providerRef.value?.tools as FixedLayoutPluginContext['tools'];
  },
  get: ((identifier) => providerRef.value?.get(identifier)) as FixedLayoutPluginContext['get'],
  getAll: ((identifier) =>
    providerRef.value?.getAll(identifier) ?? []) as FixedLayoutPluginContext['getAll'],
});
</script>

<template>
  <FixedLayoutEditorProvider ref="providerRef" v-bind="props">
    <EditorRenderer>
      <slot />
    </EditorRenderer>
  </FixedLayoutEditorProvider>
</template>
