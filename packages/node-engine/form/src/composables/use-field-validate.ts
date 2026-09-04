/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject } from 'vue';

import { FieldName } from '../types';
import { FieldModelKey } from '../vue/context';
import { useFormModel } from './use-form-model';

/**
 * Get validate method of a field with given name. the returned function could possibly do nothing if the field is not found.
 * The reason could be that the field is not rendered yet or the name given is wrong.
 * @param name
 */
export function useFieldValidate(name?: FieldName): () => void {
  const currentFieldModel = inject(FieldModelKey, null);
  const formModel = useFormModel();

  return () => {
    const fieldModel = name ? formModel.getField(name) : currentFieldModel;
    fieldModel?.validate();
  };
}
