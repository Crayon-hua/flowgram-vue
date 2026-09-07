<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { FlowDocument } from '@flowgram-vue/document';
import {
  PlaygroundVueProvider,
  createPluginContextDefault,
  SelectionService,
} from '@flowgram-vue/core';
import type { interfaces } from 'inversify';
import { ref } from 'vue';

import { type EditorPluginContext, type EditorProps, createDefaultPreset } from '../preset';

defineOptions({ name: 'EditorProvider' });

const props = defineProps<EditorProps>();
const providerRef = ref<EditorPluginContext | null>(null);

const preset = createDefaultPreset(props);

const customPluginContext = (container: interfaces.Container) =>
  ({
    ...createPluginContextDefault(container),
    get document(): FlowDocument {
      return container.get<FlowDocument>(FlowDocument);
    },
    get selection(): SelectionService {
      return container.get<SelectionService>(SelectionService);
    },
  }) as EditorPluginContext;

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
  <PlaygroundVueProvider
    ref="providerRef"
    :plugins="preset"
    :custom-plugin-context="customPluginContext"
    :parent-container="props.parentContainer"
  >
    <slot />
  </PlaygroundVueProvider>
</template>
