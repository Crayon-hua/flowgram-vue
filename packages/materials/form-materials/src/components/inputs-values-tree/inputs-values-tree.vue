<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { I18n } from '@flowgram-vue/i18n';

import { FlowValueUtils, type IFlowValue, type IInputsValues } from '@/shared';
import { useObjectList } from '@/hooks';
import { FgButton, IconPlus } from '@/ui';

import type { PropsType } from './types';
import InputValueRow from './row.vue';
import './styles.css';

const props = defineProps<PropsType>();

const { list, updateKey, updateValue, remove, add } = useObjectList<
  IInputsValues | IFlowValue | undefined
>({
  value: props.value,
  onChange: (v) => props.onChange?.(v as IInputsValues),
  sortIndexKey: (item) => (FlowValueUtils.isFlowValue(item) ? 'extra.index' : ''),
});
</script>

<template>
  <div>
    <div class="gedit-m-inputs-values-tree-tree-items">
      <InputValueRow
        v-for="item in list"
        :key="item.id"
        :key-name="item.key"
        :value="item.value"
        :readonly="readonly"
        :has-error="hasError"
        :constant-props="constantProps"
        :on-update-key="(key) => updateKey(item.id, key)"
        :on-update-value="(value) => updateValue(item.id, value)"
        :on-remove="() => remove(item.id)"
      />
    </div>
    <FgButton
      :style="{ marginTop: '10px', marginLeft: '16px' }"
      :disabled="readonly"
      @click="
        add({
          type: 'constant',
          content: '',
          schema: { type: 'string' },
        })
      "
    >
      <IconPlus />
      {{ I18n.t('Add') }}
    </FgButton>
  </div>
</template>
