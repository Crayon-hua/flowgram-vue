<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { computed, onMounted, ref, watch } from 'vue';
import { isEqual } from 'lodash-es';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import {
  TypeEditorColumnType,
  TypeEditorRowData,
} from '../../types';
import { TypeEditorOperationService, TypeEditorService } from '../../services';
import { useService, useTypeDefinitionManager } from '../../contexts';
import { typeEditorUtils } from './utils';
import { type TypeEditorMode, type TypeEditorRef, type TypeEditorVueProps } from './type';
import { useFormatter } from './hooks/formatter-value';
import { columnConfigs } from './columns';
import { ROOT_FIELD_ID } from './common';

const props = defineProps<TypeEditorVueProps>();

const extraConfig = computed(() => ({ ...(props.extraConfig || {}) }));
const { formatter, deFormatter } = useFormatter({
  mode: props.mode,
  extraConfig: extraConfig.value,
});

const typeEditor = useService<TypeEditorService<IJsonSchema>>(TypeEditorService);
const typeOperator = useService<TypeEditorOperationService<IJsonSchema>>(
  TypeEditorOperationService
);
const typeService = useTypeDefinitionManager();

const tableDom = ref<HTMLTableElement>();
const unOpenKeys = ref<Record<string, boolean>>({});
const dragId = ref<string>();

const typeSchema = computed(() => formatter(props.value));
const initialSchema = ref<IJsonSchema>(
  typeEditorUtils.clone(typeSchema.value) || typeEditorUtils.getInitialSchema()
);

typeOperator.storeState(initialSchema.value as IJsonSchema);
typeEditor.registerConfigs(columnConfigs);
props.viewConfigs.forEach((config) => {
  if (config.config) {
    typeEditor.addConfigProps(config.type, config.config);
  }
});

watch(
  () => typeSchema.value,
  (next) => {
    if (
      !isEqual(next, initialSchema.value) &&
      next &&
      (props.forceUpdate ||
        !typeEditorUtils.isTempState(initialSchema.value, extraConfig.value.customValidateName))
    ) {
      initialSchema.value = typeEditorUtils.clone(next);
    }
  }
);

const displayColumn = computed(() => props.viewConfigs.filter((v) => v.visible).map((v) => v.type));

const dataSource = computed(() => {
  const res: TypeEditorRowData<IJsonSchema>[] = [];
  let index = -1;
  const dfs = (
    schema: IJsonSchema,
    config: {
      level: number;
      parentId?: string;
      key?: string;
      parent?: IJsonSchema;
      path: string[];
    }
  ): void => {
    const { parentId, level = -1, key = ROOT_FIELD_ID, path, parent } = config;
    const id = [parentId, key || String(Date.now())].join('-');
    const typeConfig = typeService.getTypeBySchema(schema);
    const uid = parentId ? id : key;
    const rowData: TypeEditorRowData<IJsonSchema> = {
      ...schema,
      key,
      index,
      id: uid,
      level,
      self: schema,
      parentId,
      parent,
      deepChildrenCount: 0,
      isRequired: (parent?.required || []).includes(key),
      childrenCount: 0,
      disableEditColumn: [...(props.disableEditColumn || [])],
      path,
      extraConfig: { ...extraConfig.value },
    };
    index += 1;
    typeEditor.dataSourceMap[rowData.id] = rowData;
    res.push(rowData);
    if (typeConfig) {
      const children = typeConfig.getTypeSchemaProperties?.(schema);
      const childrenParent = typeConfig.getPropertiesParent?.(schema);
      if (children) {
        rowData.childrenCount = Object.keys(children).length;
        if (unOpenKeys.value[uid]) {
          return;
        }
        const parentPath = [...path, ...(typeConfig.getJsonPaths?.(schema) || [])];
        let idx = 0;
        Object.keys(children)
          .map((k) => {
            typeEditorUtils.fixFlowIndex(children[k], idx);
            idx += 1;
            return k;
          })
          .sort((k1, k2) => (children[k1].extra?.index || 0) - (children[k2].extra?.index || 0))
          .forEach((k) => {
            dfs(children[k], {
              key: k,
              parentId: id,
              parent: childrenParent,
              level: level + 1,
              path: [...parentPath, k],
            });
          });
      }
    }
  };
  if (initialSchema.value) {
    dfs(initialSchema.value, { level: -1, path: [] });
    res.shift();
    const newData = props.onEditRowDataSource ? props.onEditRowDataSource(res) : res;
    typeEditor.setDataSource(newData);
    return newData;
  }
  return [];
});

const handleChange = (type?: IJsonSchema, ctx: { storeState?: boolean } = {}) => {
  const { storeState = true } = ctx;
  const newSchema = JSON.parse(JSON.stringify(type || initialSchema.value)) as IJsonSchema;
  initialSchema.value = { ...newSchema };
  const final = typeEditorUtils.formateTypeSchema(newSchema, extraConfig.value);
  if (storeState) {
    typeOperator.storeState(newSchema);
  }
  props.onChange?.(deFormatter(final)!);
};

typeEditor.onChange = handleChange;

const activePos = ref(typeEditor.activePos);
typeEditor.onActivePosChange.event((v) => {
  activePos.value = v;
});

const instance: TypeEditorRef<TypeEditorMode, IJsonSchema> = {
  getService: () => typeEditor,
  getOperator: () => typeOperator,
  getContainer: () => tableDom.value,
  getValue: () => deFormatter(typeEditor.rootTypeSchema),
  setValue(originNewVal) {
    let newVal = originNewVal;
    if (props.onCustomSetValue) {
      newVal = props.onCustomSetValue(newVal);
    }
    const newSchema = formatter(newVal)!;
    initialSchema.value = newSchema;
    typeOperator.storeState(newSchema);
    const final = typeEditorUtils.formateTypeSchema(newSchema, extraConfig.value);
    props.onChange?.(deFormatter(final)!);
  },
  undo: () => {
    typeOperator.undo();
    typeEditor.onChange(typeOperator.getCurrentState(), { storeState: false });
  },
  redo: () => {
    typeOperator.redo();
    typeEditor.onChange(typeOperator.getCurrentState(), { storeState: false });
  },
};

watch(
  () => initialSchema.value,
  (v) => {
    typeEditor.rootTypeSchema = v;
  },
  { immediate: true }
);

onMounted(() => {
  props.onInit?.({ current: instance });
});

defineExpose(instance);

const onDropRow = (target: TypeEditorRowData<IJsonSchema>) => {
  if (!dragId.value || dragId.value === target.id) {
    return;
  }
  const dragData = typeEditor.dataSourceMap[dragId.value];
  if (!dragData?.parent?.properties || !target.parent?.properties) {
    dragId.value = undefined;
    return;
  }
  if (target.parent.properties[dragData.key] && target.parent !== dragData.parent) {
    dragId.value = undefined;
    return;
  }
  delete dragData.parent.properties[dragData.key];
  target.parent.properties[dragData.key] = dragData.self;
  typeEditorUtils.fixFlowIndex(dragData);
  dragData.extra!.index = (target.extra?.index || 0) + 0.1;
  typeEditorUtils.sortProperties(target.parent);
  typeEditorUtils.sortProperties(dragData.parent);
  handleChange();
  dragId.value = undefined;
};

const cellProps = (row: TypeEditorRowData<IJsonSchema>, columnType: TypeEditorColumnType) => ({
  rowData: row,
  readonly: props.readonly,
  typeEditor,
  unOpenKeys: unOpenKeys.value,
  error: false,
  onChange: () => handleChange(),
  onViewMode: () => typeEditor.clearActivePos(),
  onEditMode: () => {
    if (!props.readonly) {
      typeEditor.setActivePos({
        x: displayColumn.value.indexOf(columnType),
        y: row.index,
      });
    }
  },
  onChildrenVisibleChange: (id: string, val: boolean) => {
    unOpenKeys.value = { ...unOpenKeys.value, [id]: val };
  },
});
</script>

<template>
  <div class="fg-type-editor">
    <table ref="tableDom" :class="['fg-type-table', props.tableClassName]">
      <thead>
        <tr>
          <th
            v-for="col in displayColumn"
            :key="col"
            :style="{ width: typeEditor.getConfigByType(col)?.width ? `${typeEditor.getConfigByType(col)?.width}%` : undefined }"
          >
            {{ typeEditor.getConfigByType(col)?.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="dataSource.length === 0">
          <td :colspan="displayColumn.length">
            <div class="fg-type-empty">No content. Please add.</div>
          </td>
        </tr>
        <tr
          v-for="row in dataSource"
          :key="row.id"
          class="fg-type-row"
          :class="{ 'is-dragging': dragId === row.id }"
          draggable="true"
          @dragstart="dragId = row.id"
          @dragover.prevent
          @drop.prevent="onDropRow(row)"
        >
          <td v-for="col in displayColumn" :key="col">
            <component
              :is="
                activePos.x === displayColumn.indexOf(col) &&
                activePos.y === row.index
                  ? typeEditor.getConfigByType(col)?.editRender ||
                    typeEditor.getConfigByType(col)?.viewRender
                  : typeEditor.getConfigByType(col)?.viewRender
              "
              v-bind="cellProps(row, col)"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
