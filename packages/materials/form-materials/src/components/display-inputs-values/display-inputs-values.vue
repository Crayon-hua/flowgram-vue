<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed } from 'vue';
import { isPlainObject } from 'lodash-es';
import { useScopeAvailable } from '@flowgram-vue/variable-core';

import { type IInputsValues } from '@/shared/flow-value';
import { FlowValueUtils } from '@/shared';
import { DisplayFlowValue } from '@/components/display-flow-value';
import DisplayInputsValueAllInTag from './display-inputs-value-all-in-tag.vue';

import './styles.css';

defineProps<{
  value?: IInputsValues;
  showIconInTree?: boolean;
}>();

const childEntries = (value?: IInputsValues) => Object.entries(value || {});
</script>

<template>
  <div class="gedit-m-display-inputs-wrapper">
    <template v-for="[key, child] in childEntries(value)" :key="key">
      <DisplayFlowValue
        v-if="FlowValueUtils.isFlowValue(child)"
        :title="key"
        :value="child"
        :show-icon-in-tree="showIconInTree"
      />
      <DisplayInputsValueAllInTag
        v-else-if="isPlainObject(child)"
        :title="key"
        :value="child"
        :show-icon-in-tree="showIconInTree"
      />
    </template>
  </div>
</template>
