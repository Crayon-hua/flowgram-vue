<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { I18n } from '@flowgram-vue/i18n';

import { useObjectList } from '@/hooks';
import { InjectVariableSelector } from '@/components/variable-selector';
import { FgButton, FgInput, IconDelete, IconPlus } from '@/ui';

import type { PropsType } from './types';
import './styles.css';

const props = defineProps<PropsType>();
const { list, add, updateKey, updateValue, remove } = useObjectList(props);
</script>

<template>
  <div>
    <div class="gedit-m-batch-outputs-rows" :style="style">
      <div v-for="item in list" :key="item.id" class="gedit-m-batch-outputs-row">
        <FgInput
          :style="{ width: '100px' }"
          :disabled="readonly"
          :value="item.key"
          @change="(v) => updateKey(item.id, v)"
        />
        <InjectVariableSelector
          :style="{ flexGrow: 1 }"
          :readonly="readonly"
          :value="item.value?.content"
          :on-change="(v) => updateValue(item.id, { type: 'ref', content: v })"
        />
        <FgButton :disabled="readonly" @click="remove(item.id)">
          <IconDelete />
        </FgButton>
      </div>
    </div>
    <FgButton :disabled="readonly" @click="() => add()">
      <IconPlus />
      {{ I18n.t('Add') }}
    </FgButton>
  </div>
</template>
