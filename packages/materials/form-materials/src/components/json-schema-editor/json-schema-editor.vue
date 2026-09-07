<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';
import { I18n } from '@flowgram-vue/i18n';

import { FgButton, IconPlus } from '@/ui';

import type { ConfigType } from './types';
import { usePropertiesEdit } from './hooks';
import PropertyEdit from './property-edit.vue';
import './styles.css';

const DEFAULT = { type: 'object' };

const props = defineProps<{
  value?: IJsonSchema;
  onChange?: (value: IJsonSchema) => void;
  config?: ConfigType;
  className?: string;
  readonly?: boolean;
}>();

const schemaValue = computed(() => props.value || DEFAULT);
const { propertyList, onAddProperty, onRemoveProperty, onEditProperty } = usePropertiesEdit(
  schemaValue.value,
  props.onChange
);
</script>

<template>
  <div class="gedit-m-json-schema-editor-container">
    <div class="gedit-m-json-schema-editor-tree-items">
      <PropertyEdit
        v-for="_property in propertyList"
        :key="_property.key"
        :readonly="readonly"
        :value="_property"
        :config="config"
        :on-change="(_v) => onEditProperty(_property.key!, _v)"
        :on-remove="() => onRemoveProperty(_property.key!)"
      />
    </div>
    <FgButton :disabled="readonly" :style="{ marginTop: '10px', marginLeft: '16px' }" @click="onAddProperty">
      <IconPlus />
      {{ config?.addButtonText ?? I18n.t('Add') }}
    </FgButton>
  </div>
</template>
