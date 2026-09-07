<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed } from 'vue';
import { useScopeAvailable } from '@flowgram-vue/variable-core';

import { type IInputsValues } from '@/shared/flow-value';
import { FlowValueUtils } from '@/shared';
import { DisplaySchemaTag } from '@/components/display-schema-tag';

const props = defineProps<{
  value?: IInputsValues;
  title: string;
  showIconInTree?: boolean;
}>();

const available = useScopeAvailable();
const schema = computed(() => FlowValueUtils.inferJsonSchema(props.value, available.value.scope));
</script>

<template>
  <DisplaySchemaTag :title="title" :value="schema" :show-icon-in-tree="showIconInTree" />
</template>
