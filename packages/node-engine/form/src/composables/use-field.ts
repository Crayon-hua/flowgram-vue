/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject, onBeforeUnmount } from 'vue';

import { Disposable, useRefresh } from '@flowgram-vue/utils';

import { Field, FieldArray, FieldName, FieldValue } from '../types';
import { toField } from '../core/to-field';
import { FieldArrayModel, toFieldArray } from '../core';
import { FieldModelKey } from '../vue/context';
import { useFormModel } from './use-form-model';

/**
 * @deprecated
 * `useField` is deprecated because its return relies on Vue render. if the Field is not rendered, the return would be
 * undefined. If you simply want to monitor the change of the value of a certain path, please use `useWatch(fieldName)`
 * @param name
 */
export function useField<
  TFieldValue = FieldValue,
  TField extends Field<TFieldValue> | FieldArray<TFieldValue> = Field<TFieldValue>
>(name?: FieldName): TField | undefined {
  const currentFieldModel = inject(FieldModelKey, null);
  const formModel = useFormModel();
  const refresh = useRefresh();
  const fieldModel = name ? formModel.getField(name) : currentFieldModel;

  if (fieldModel) {
    const disposable: Disposable = fieldModel.onValueChange(() => refresh());
    onBeforeUnmount(() => {
      disposable.dispose();
    });
  }

  if (!fieldModel) {
    return undefined;
  }

  if (fieldModel instanceof FieldArrayModel) {
    return toFieldArray<TFieldValue>(fieldModel) as unknown as TField;
  }

  return toField(fieldModel) as unknown as TField;
}
