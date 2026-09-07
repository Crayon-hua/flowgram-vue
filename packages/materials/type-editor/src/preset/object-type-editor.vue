<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { computed } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import { TypeEditorColumnType, type TypeEditorColumnViewConfig } from '../types';
import { ToolbarKey } from '../components/type-editor/type';
import TypeEditor from '../components/type-editor/type-editor.vue';

defineOptions({ name: 'ObjectTypeEditor' });

const defaultViewConfigs: TypeEditorColumnViewConfig[] = [
  { type: TypeEditorColumnType.Key, visible: true },
  { type: TypeEditorColumnType.Type, visible: true },
  { type: TypeEditorColumnType.Description, visible: true },
  { type: TypeEditorColumnType.Required, visible: true },
  { type: TypeEditorColumnType.Default, visible: true },
  { type: TypeEditorColumnType.Operate, visible: true },
];

const props = defineProps<{
  value?: IJsonSchema;
  readonly?: boolean;
  config?: {
    rootKey?: string;
    viewConfigs?: TypeEditorColumnViewConfig[];
  };
}>();

const emit = defineEmits<{
  change: [value?: IJsonSchema];
}>();

const rootKey = computed(() => props.config?.rootKey || 'outputs');
const viewConfigs = computed(() => props.config?.viewConfigs || defaultViewConfigs);

const wrapValue = computed<IJsonSchema>(() => ({
  type: 'object',
  properties: { [rootKey.value]: props.value || { type: 'object' } },
}));

const disableEditColumn = computed(() => {
  if (!props.readonly) {
    return [];
  }
  return viewConfigs.value.map((v) => ({
    column: v.type,
    reason: 'This field is not editable.',
  }));
});
</script>

<template>
  <div>
    <TypeEditor
      :readonly="props.readonly"
      mode="type-definition"
      :toolbar-config="[ToolbarKey.Import, ToolbarKey.UndoRedo]"
      :root-level="1"
      :value="wrapValue"
      :disable-edit-column="disableEditColumn"
      :view-configs="defaultViewConfigs"
      :on-change="(v) => emit('change', v?.properties?.[rootKey])"
      :on-custom-set-value="
        (newType) => ({
          type: 'object',
          properties: { [rootKey]: newType },
        })
      "
      :get-root-schema="(type) => type.properties![rootKey]"
      :on-edit-row-data-source="
        (dataSource) => {
          if (dataSource[0]) {
            dataSource[0].disableEditColumn = [
              { column: TypeEditorColumnType.Key, reason: 'This field is not editable.' },
              { column: TypeEditorColumnType.Type, reason: 'This field is not editable.' },
              { column: TypeEditorColumnType.Required, reason: 'This field is not editable.' },
              { column: TypeEditorColumnType.Default, reason: 'This field is not editable.' },
              { column: TypeEditorColumnType.Operate, reason: 'This field is not editable.' },
            ];
            dataSource[0].cannotDrag = true;
          }
          return dataSource;
        }
      "
    />
  </div>
</template>
