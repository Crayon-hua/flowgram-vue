<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, type VNode } from 'vue';
import { JsonSchemaUtils } from '@flowgram-vue/json-schema';
import { useScopeAvailable } from '@flowgram-vue/variable-core';

import { type IFlowValue, FlowValueUtils } from '@/shared';
import { DisplaySchemaTag } from '@/components/display-schema-tag';

const props = defineProps<{
  value?: IFlowValue;
  title?: VNode | string;
  showIconInTree?: boolean;
}>();

const available = useScopeAvailable();
const variable = computed(() =>
  props.value?.type === 'ref' ? available.value.getByKeyPath(props.value?.content) : undefined
);

const schema = computed(() => {
  if (props.value?.type === 'ref') {
    return JsonSchemaUtils.astToSchema(variable.value?.type);
  }
  if (props.value?.type === 'template') {
    return { type: 'string' };
  }
  if (props.value?.type === 'constant') {
    return FlowValueUtils.inferConstantJsonSchema(props.value);
  }
  return { type: 'unknown' };
});
</script>

<template>
  <DisplaySchemaTag
    :title="title"
    :value="schema"
    :show-icon-in-tree="showIconInTree"
    :warning="value?.type === 'ref' && !variable"
  />
</template>
