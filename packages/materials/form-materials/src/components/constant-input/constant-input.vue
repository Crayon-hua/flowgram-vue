<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, h } from 'vue';
import { I18n } from '@flowgram-vue/i18n';

import { useTypeManager } from '@/plugins';
import { FgInput } from '@/ui';

import type { PropsType } from './types';

const props = defineProps<PropsType>();

const typeManager = useTypeManager();

const Renderer = computed(() => {
  const strategy = (props.strategies || []).find((_strategy) => _strategy.hit(props.schema));
  if (!strategy) {
    return typeManager.getTypeBySchema(props.schema)?.ConstantRenderer;
  }
  return strategy?.Renderer;
});
</script>

<template>
  <component
    :is="Renderer"
    v-if="Renderer"
    :value="value"
    :readonly="readonly"
    :schema="schema"
    v-bind="{ ...$attrs }"
    @change="onChange"
  />
  <component
    :is="fallbackRenderer"
    v-else-if="fallbackRenderer"
    :value="value"
    :readonly="readonly"
    :schema="schema"
    v-bind="{ ...$attrs }"
    @change="onChange"
  />
  <FgInput v-else disabled :placeholder="I18n.t('Unsupported type')" />
</template>
