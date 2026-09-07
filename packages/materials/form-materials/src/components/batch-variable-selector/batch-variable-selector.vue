<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { PrivateScopeProvider } from '@flowgram-vue/node-variable-plugin';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import { VariableSelector, type VariableSelectorProps } from '@/components/variable-selector';

const batchVariableSchema: IJsonSchema = {
  type: 'array',
  extra: { weak: true },
};

defineProps<VariableSelectorProps>();
</script>

<template>
  <PrivateScopeProvider>
    <VariableSelector v-bind="$props" :include-schema="batchVariableSchema" />
  </PrivateScopeProvider>
</template>
