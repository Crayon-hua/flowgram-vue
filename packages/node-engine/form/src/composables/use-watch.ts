/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount } from 'vue';

import { useRefresh } from '@flowgram-vue/utils';

import { FieldName, FieldValue } from '../types';
import { useFormModel } from './use-form-model';

/**
 * Listen to the field data change and refresh the Vue component.
 * @param name the field's uniq name (path)
 */
export function useWatch<TValue = FieldValue>(name: FieldName): TValue {
  const refresh = useRefresh();

  const formModel = useFormModel();

  if (!formModel) {
    throw new Error('[Form] error in useWatch, formModel not found');
  }

  const disposable = formModel.onFormValuesUpdated(({ name: updatedName }) => {
    if (updatedName === name) {
      refresh();
    }
  });
  onBeforeUnmount(() => disposable.dispose());

  return formModel.getValueIn<TValue>(name);
}
