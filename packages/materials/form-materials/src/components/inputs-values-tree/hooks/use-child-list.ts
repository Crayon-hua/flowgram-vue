/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, type ComputedRef } from 'vue';
import { isPlainObject } from 'lodash-es';

import { FlowValueUtils } from '@/shared';
import { useObjectList } from '@/hooks';

export function useChildList(
  value?: any,
  onChange?: (value: any) => void
): {
  canAddField: ComputedRef<boolean>;
  hasChildren: ComputedRef<boolean>;
  list: ReturnType<typeof useObjectList<any>>['list'];
  add: (defaultValue?: any) => void;
  updateKey: (id: string, key: string) => void;
  updateValue: (id: string, value: any) => void;
  remove: (id: string) => void;
} {
  const canAddField = computed(() => {
    if (!isPlainObject(value)) {
      return false;
    }
    if (FlowValueUtils.isFlowValue(value)) {
      return FlowValueUtils.isConstant(value) && value?.schema?.type === 'object';
    }
    return true;
  });

  const objectListValue = computed(() => {
    if (isPlainObject(value)) {
      if (FlowValueUtils.isFlowValue(value)) {
        return undefined;
      }
      return value;
    }
    return undefined;
  });

  const { list, add, updateKey, updateValue, remove } = useObjectList<any>({
    value: objectListValue.value,
    onChange: (next) => {
      onChange?.(next);
    },
    sortIndexKey: (item) => (FlowValueUtils.isFlowValue(item) ? 'extra.index' : ''),
  });

  const hasChildren = computed(
    () => canAddField.value && (list.value.length > 0 || Object.keys(objectListValue.value || {}).length > 0)
  );

  return {
    canAddField,
    hasChildren,
    list,
    add,
    updateKey,
    updateValue,
    remove,
  };
}
