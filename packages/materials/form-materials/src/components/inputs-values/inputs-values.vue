<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { I18n } from '@flowgram-vue/i18n';

import { type IFlowConstantRefValue, type IFlowValue } from '@/shared';
import { useObjectList } from '@/hooks';
import { InjectDynamicValueInput } from '@/components/dynamic-value-input';
import { BlurInput } from '@/components/blur-input';
import { FgButton, FgIconButton, IconDelete, IconPlus } from '@/ui';

import type { PropsType } from './types';
import './styles.css';

const props = defineProps<PropsType>();

const { list, updateKey, updateValue, remove, add } = useObjectList<IFlowValue | undefined>({
  get value() {
    return props.value;
  },
  get onChange() {
    return props.onChange;
  },
  sortIndexKey: 'extra.index',
});
</script>

<template>
  <div>
    <div class="gedit-m-inputs-values-rows" :style="style">
      <div v-for="item in list" :key="item.id" class="gedit-m-inputs-values-row">
        <BlurInput
          :style="{ width: '100px', minWidth: '100px', maxWidth: '100px' }"
          :disabled="readonly"
          :value="item.key"
          :placeholder="I18n.t('Input Key')"
          @change="(v) => updateKey(item.id, v)"
        />
        <InjectDynamicValueInput
          :style="{ flexGrow: 1 }"
          :readonly="readonly"
          :value="item.value as IFlowConstantRefValue"
          :schema="schema"
          :has-error="hasError"
          :constant-props="{
            ...constantProps,
            strategies: [...(constantProps?.strategies || [])],
          }"
          :on-change="(v) => updateValue(item.id, v)"
        />
        <FgIconButton :disabled="readonly" :icon="IconDelete()" @click="remove(item.id)" />
      </div>
    </div>
    <FgButton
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
