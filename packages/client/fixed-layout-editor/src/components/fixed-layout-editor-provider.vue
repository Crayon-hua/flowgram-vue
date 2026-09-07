<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { interfaces } from 'inversify';
import { HistoryService } from '@flowgram-vue/history';
import {
  FlowDocument,
  createPluginContextDefault,
  PlaygroundVueProvider,
  ClipboardService,
  SelectionService,
  Playground,
} from '@flowgram-vue/editor';
import { ref } from 'vue';

import { FlowOperationService } from '../types';
import {
  createFixedLayoutPreset,
  type FixedLayoutPluginContext,
  type FixedLayoutPluginTools,
  type FixedLayoutProps,
} from '../preset';

defineOptions({ name: 'FixedLayoutEditorProvider' });

const props = defineProps<FixedLayoutProps>();
const providerRef = ref<FixedLayoutPluginContext | null>(null);

const preset = createFixedLayoutPreset(props);

const customPluginContext = (container: interfaces.Container) =>
  ({
    ...createPluginContextDefault(container),
    get document(): FlowDocument {
      return container.get<FlowDocument>(FlowDocument);
    },
    get operation(): FlowOperationService {
      return container.get<FlowOperationService>(FlowOperationService);
    },
    get clipboard(): ClipboardService {
      return container.get<ClipboardService>(ClipboardService);
    },
    get selection(): SelectionService {
      return container.get<SelectionService>(SelectionService);
    },
    get history(): HistoryService {
      return container.get<HistoryService>(HistoryService);
    },
    get tools(): FixedLayoutPluginTools {
      return {
        fitView: (easing?: boolean) => {
          const playgroundConfig = container.get<Playground>(Playground).config;
          const doc = container.get(FlowDocument);
          return playgroundConfig.fitView(doc.root.bounds, easing, 30);
        },
      };
    },
  }) as FixedLayoutPluginContext;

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
  <PlaygroundVueProvider
    ref="providerRef"
    :plugins="preset"
    :custom-plugin-context="customPluginContext"
    :parent-container="props.parentContainer"
  >
    <slot />
  </PlaygroundVueProvider>
</template>
