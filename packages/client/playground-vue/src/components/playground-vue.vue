<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import {
  createPlaygroundPlugin,
  PlaygroundVueProvider,
  PlaygroundVueRenderer,
  type PluginContext,
} from '@flowgram-vue/core';
import { ref } from 'vue';

import { PlaygroundContentLayer } from '../layers/playground-content-layer';
import { createPlaygroundVuePreset, type PlaygroundVueProps } from '../preset';

defineOptions({ name: 'PlaygroundVue' });

const props = defineProps<PlaygroundVueProps>();

const providerRef = ref<PluginContext | null>(null);

const contentLoadPlugin = createPlaygroundPlugin({
  onInit(ctx) {
    ctx.playground.registerLayer(PlaygroundContentLayer);
  },
});

const preset = createPlaygroundVuePreset(props, [contentLoadPlugin]);

defineExpose({
  get playground() {
    return providerRef.value?.playground as PluginContext['playground'];
  },
  get container() {
    return providerRef.value?.container as PluginContext['container'];
  },
  get: ((identifier) => providerRef.value?.get(identifier)) as PluginContext['get'],
  getAll: ((identifier) => providerRef.value?.getAll(identifier) ?? []) as PluginContext['getAll'],
});
</script>

<template>
  <PlaygroundVueProvider
    ref="providerRef"
    :plugins="preset"
    :parent-container="props.parentContainer"
  >
    <PlaygroundVueRenderer>
      <slot />
    </PlaygroundVueRenderer>
  </PlaygroundVueProvider>
</template>
