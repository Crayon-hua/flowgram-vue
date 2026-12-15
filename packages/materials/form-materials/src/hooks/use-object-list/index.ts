/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { ref, watch, type Ref } from 'vue';

import { nanoid } from 'nanoid';
import { difference, get, isObject, set } from 'lodash-es';

function genId() {
  return nanoid();
}

interface ListItem<ValueType> {
  id: string;
  key?: string;
  value?: ValueType;
}

type ObjectType<ValueType> = Record<string, ValueType | undefined>;

export function useObjectList<ValueType>(params: {
  value?: ObjectType<ValueType>;
  onChange: (value?: ObjectType<ValueType>) => void;
  sortIndexKey?: string | ((item: ValueType | undefined) => string);
}): {
  list: Ref<ListItem<ValueType>[]>;
  add: (defaultValue?: ValueType) => void;
  updateKey: (itemId: string, key: string) => void;
  updateValue: (itemId: string, value: ValueType) => void;
  remove: (itemId: string) => void;
} {
  const list = ref<ListItem<ValueType>[]>([]) as Ref<ListItem<ValueType>[]>;
  const effectVersion = ref(0);
  const changeVersion = ref(0);

  const getSortIndex = (item?: ValueType) => {
    if (typeof params.sortIndexKey === 'function') {
      return get(item, params.sortIndexKey(item)) || 0;
    }
    return get(item, params.sortIndexKey || '') || 0;
  };

  watch(
    () => params.value,
    (value) => {
      effectVersion.value = effectVersion.value + 1;
      if (effectVersion.value === changeVersion.value) {
        return;
      }
      effectVersion.value = changeVersion.value;

      const newKeys = Object.entries(value || {})
        .sort((a, b) => getSortIndex(a[1]) - getSortIndex(b[1]))
        .map(([key]) => key);

      const oldKeys = list.value.map((item) => item.key).filter(Boolean) as string[];
      const addKeys = difference(newKeys, oldKeys);

      list.value = list.value
        .filter((item) => !item.key || newKeys.includes(item.key))
        .map((item) => ({
          id: item.id,
          key: item.key,
          value: item.key ? value?.[item.key!] : item.value,
        }))
        .concat(
          addKeys.map((_key) => ({
            id: genId(),
            key: _key,
            value: value?.[_key],
          }))
        );
    },
    { immediate: true, deep: true }
  );

  const add = (defaultValue?: ValueType) => {
    list.value = [
      ...list.value,
      {
        id: genId(),
        value: defaultValue,
      },
    ];
  };

  const updateValue = (itemId: string, nextValue: ValueType) => {
    changeVersion.value = changeVersion.value + 1;

    const nextList = list.value.map((_item) => {
      if (_item.id === itemId) {
        return {
          ..._item,
          value: nextValue,
        };
      }
      return _item;
    });

    params.onChange(
      Object.fromEntries(
        nextList
          .filter((item) => item.key)
          .map((item) => [item.key!, item.value])
          .map((_res, idx) => {
            const indexKey =
              typeof params.sortIndexKey === 'function'
                ? params.sortIndexKey(_res[1] as ValueType | undefined)
                : params.sortIndexKey;

            if (isObject(_res[1]) && indexKey) {
              set(_res[1], indexKey, idx);
            }
            return _res;
          })
      )
    );

    list.value = nextList;
  };

  const updateKey = (itemId: string, key: string) => {
    changeVersion.value = changeVersion.value + 1;

    const nextList = list.value.map((_item) => {
      if (_item.id === itemId) {
        return {
          ..._item,
          key,
        };
      }
      return _item;
    });

    params.onChange(
      Object.fromEntries(nextList.filter((item) => item.key).map((item) => [item.key!, item.value]))
    );

    list.value = nextList;
  };

  const remove = (itemId: string) => {
    changeVersion.value = changeVersion.value + 1;

    const nextList = list.value.filter((_item) => _item.id !== itemId);

    params.onChange(
      Object.fromEntries(nextList.filter((item) => item.key).map((item) => [item.key!, item.value]))
    );

    list.value = nextList;
  };

  return { list, add, updateKey, updateValue, remove };
}
