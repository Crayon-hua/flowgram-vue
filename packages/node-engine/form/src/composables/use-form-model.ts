/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject } from 'vue';

import { FormModel } from '../core/form-model';
import { FormModelKey } from '../vue/context';

export function useFormModel(): FormModel {
  const formModel = inject(FormModelKey, null);
  if (!formModel) {
    throw new Error('[Form] formModel not found, make sure you are using this inside <Form />');
  }
  return formModel;
}
