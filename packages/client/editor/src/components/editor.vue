<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { ref } from 'vue';

import { type EditorPluginContext, type EditorProps } from '../preset';
import { EditorRenderer } from './editor-renderer';
import EditorProvider from './editor-provider.vue';

defineOptions({ name: 'Editor' });

const props = defineProps<EditorProps>();
const providerRef = ref<EditorPluginContext | null>(null);

defineExpose({
  get playground() {
    return providerRef.value?.playground as EditorPluginContext['playground'];
  },
  get container() {
    return providerRef.value?.container as EditorPluginContext['container'];
  },
  get document() {
    return providerRef.value?.document as EditorPluginContext['document'];
  },
  get selection() {
    return providerRef.value?.selection as EditorPluginContext['selection'];
  },
  get: ((identifier) => providerRef.value?.get(identifier)) as EditorPluginContext['get'],
  getAll: ((identifier) =>
    providerRef.value?.getAll(identifier) ?? []) as EditorPluginContext['getAll'],
});
</script>

<template>
  <EditorProvider ref="providerRef" v-bind="props">
    <EditorRenderer>
      <slot />
    </EditorRenderer>
  </EditorProvider>
</template>
