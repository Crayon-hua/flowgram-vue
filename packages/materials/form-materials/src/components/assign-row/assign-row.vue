<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { IFlowConstantRefValue } from '@/shared';
import { InjectVariableSelector } from '@/components/variable-selector';
import { InjectDynamicValueInput } from '@/components/dynamic-value-input';
import { BlurInput } from '@/components/blur-input';
import { FgIconButton, IconMinus } from '@/ui';

import type { AssignRowProps } from './types';

const props = withDefaults(defineProps<AssignRowProps>(), {
  value: () => ({ operator: 'assign' as const }),
});
</script>

<template>
  <div style="display: flex; align-items: center; gap: 5px">
    <div style="width: 150px; min-width: 150px; max-width: 150px">
      <InjectVariableSelector
        v-if="props.value?.operator === 'assign'"
        :style="{ width: '100%', height: '26px' }"
        :value="props.value?.left && typeof props.value.left === 'object' ? props.value.left.content : undefined"
        :config="{ placeholder: 'Select Left' }"
        :on-change="
          (v: string[] | undefined) =>
            props.onChange?.({
              ...props.value,
              operator: 'assign',
              left: { type: 'ref', content: v },
            })
        "
      />
      <BlurInput
        v-else
        :style="{ height: '26px' }"
        placeholder="Input Name"
        :value="typeof props.value?.left === 'string' ? props.value.left : ''"
        @change="
          (v) =>
            props.onChange?.({
              ...props.value,
              operator: 'declare',
              left: v,
            })
        "
      />
    </div>
    <div style="flex-grow: 1">
      <InjectDynamicValueInput
        :readonly="readonly"
        :value="props.value?.right as IFlowConstantRefValue | undefined"
        :on-change="
          (v?: IFlowConstantRefValue) =>
            props.onChange?.({
              ...props.value!,
              right: v,
            })
        "
      />
    </div>
    <div v-if="onDelete">
      <FgIconButton :icon="IconMinus()" @click="onDelete?.()" />
    </div>
  </div>
</template>
