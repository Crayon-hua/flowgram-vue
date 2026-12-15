/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, ref, toValue, watch, type MaybeRefOrGetter } from 'vue';
import { difference, omit } from 'lodash-es';
import { produce } from 'immer';
import { IJsonSchema, type JsonSchemaTypeManager, useTypeManager } from '@flowgram-vue/json-schema';

import { PropertyValueType } from './types';

let _id = 0;
function genId() {
  return _id++;
}

export function usePropertiesEdit(
  value?: MaybeRefOrGetter<PropertyValueType | undefined>,
  onChange?: (value: PropertyValueType) => void
) {
  const typeManager = useTypeManager() as JsonSchemaTypeManager;
  const currentValue = () => toValue(value) || {};
  const drilldownSchema = computed(() => typeManager.getPropertiesParent(currentValue()));
  const canAddField = computed(() => typeManager.canAddField(currentValue()));
  const propertyList = ref<PropertyValueType[]>([]);
  const latestPropertyListRef = ref(propertyList.value);
  const effectVersion = ref(0);
  const changeVersion = ref(0);

  watch(
    drilldownSchema,
    () => {
      effectVersion.value = effectVersion.value + 1;
      if (effectVersion.value === changeVersion.value) {
        return;
      }
      effectVersion.value = changeVersion.value;

      const _list = latestPropertyListRef.value;
      const newNames = Object.entries(drilldownSchema.value?.properties || {})
        .sort(([, a], [, b]) => (a.extra?.index ?? 0) - (b.extra?.index ?? 0))
        .map(([key]) => key);

      const oldNames = _list.map((item) => item.name).filter(Boolean) as string[];
      const addNames = difference(newNames, oldNames);

      const next = _list
        .filter((item) => !item.name || newNames.includes(item.name))
        .map((item) => ({
          key: item.key,
          name: item.name,
          isPropertyRequired: drilldownSchema.value?.required?.includes(item.name || '') || false,
          ...(drilldownSchema.value?.properties?.[item.name || ''] || item || {}),
        }))
        .concat(
          addNames.map((_name) => ({
            key: genId(),
            name: _name,
            isPropertyRequired: drilldownSchema.value?.required?.includes(_name) || false,
            ...(drilldownSchema.value?.properties?.[_name] || {}),
          }))
        );

      latestPropertyListRef.value = next;
      propertyList.value = next;
    },
    { immediate: true }
  );

  const updatePropertyList = (updater: (list: PropertyValueType[]) => PropertyValueType[]) => {
    changeVersion.value = changeVersion.value + 1;
    const next = updater(latestPropertyListRef.value);
    latestPropertyListRef.value = next;
    propertyList.value = next;

    const nextProperties: Record<string, IJsonSchema> = {};
    const nextRequired: string[] = [];

    for (const _property of next) {
      if (!_property.name) {
        continue;
      }
      nextProperties[_property.name] = omit(_property, ['key', 'name', 'isPropertyRequired']);
      if (_property.isPropertyRequired) {
        nextRequired.push(_property.name);
      }
    }

    onChange?.(
      produce(currentValue(), (draft) => {
        const propertiesParent = typeManager.getPropertiesParent(draft);
        if (propertiesParent) {
          propertiesParent.properties = nextProperties;
          propertiesParent.required = nextRequired;
        }
      })
    );
  };

  const onAddProperty = () => {
    const _list = latestPropertyListRef.value;
    const next = [
      ..._list,
      { key: genId(), name: '', type: 'string', extra: { index: _list.length + 1 } },
    ];
    latestPropertyListRef.value = next;
    propertyList.value = next;
  };

  const onRemoveProperty = (key: number) => {
    updatePropertyList((_list) => _list.filter((_property) => _property.key !== key));
  };

  const onEditProperty = (key: number, nextValue: PropertyValueType) => {
    updatePropertyList((_list) =>
      _list.map((_property) => (_property.key === key ? nextValue : _property))
    );
  };

  watch(canAddField, (next) => {
    if (!next) {
      latestPropertyListRef.value = [];
      propertyList.value = [];
    }
  });

  return {
    propertyList,
    canAddField,
    onAddProperty,
    onRemoveProperty,
    onEditProperty,
  };
}
