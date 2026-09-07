<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { interfaces } from 'inversify';
import { WorkflowDocument, fitView } from '@flowgram-vue/free-layout-core';
import { HistoryService } from '@flowgram-vue/free-history-plugin';
import {
  PlaygroundVueProvider,
  createPluginContextDefault,
  ClipboardService,
  SelectionService,
  Playground,
} from '@flowgram-vue/editor';
import { ref } from 'vue';

import { WorkflowOperationService } from '../types';
import { WorkflowAutoLayoutTool } from '../tools';
import {
  createFreeLayoutPreset,
  type FreeLayoutPluginContext,
  type FreeLayoutPluginTools,
  type FreeLayoutProps,
} from '../preset';

defineOptions({ name: 'FreeLayoutEditorProvider' });

const props = defineProps<FreeLayoutProps>();
const providerRef = ref<FreeLayoutPluginContext | null>(null);

const preset = createFreeLayoutPreset(props);

const customPluginContext = (container: interfaces.Container) =>
  ({
    ...createPluginContextDefault(container),
    get document(): WorkflowDocument {
      return container.get<WorkflowDocument>(WorkflowDocument);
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
    get operation(): WorkflowOperationService {
      return container.get<WorkflowOperationService>(WorkflowOperationService);
    },
    get tools(): FreeLayoutPluginTools {
      const autoLayoutTool = container.get<WorkflowAutoLayoutTool>(WorkflowAutoLayoutTool);
      return {
        autoLayout: autoLayoutTool.handle.bind(autoLayoutTool),
        fitView: (easing?: boolean) =>
          fitView(
            container.get<WorkflowDocument>(WorkflowDocument),
            container.get<Playground>(Playground).config,
            easing
          ),
      };
    },
  }) as FreeLayoutPluginContext;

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
  <PlaygroundVueProvider
    ref="providerRef"
    :plugins="preset"
    :custom-plugin-context="customPluginContext"
    :parent-container="props.parentContainer"
  >
    <slot />
  </PlaygroundVueProvider>
</template>
