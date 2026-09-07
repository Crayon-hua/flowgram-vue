/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount } from 'vue';

import type { OnFormValuesChangePayload } from '@flowgram-vue/form-core';
import { createForm, ValidateTrigger, type IForm } from '@flowgram-vue/form';

import { createValidate } from '../utils';
import { FormSchema, FormSchemaValidate } from '../types';
import { FormSchemaModel } from '../model';

export interface FormInstance {
  model: FormSchemaModel;
  form: IForm;
}
export interface UseCreateFormOptions {
  defaultValues?: any;
  validate?: Record<string, FormSchemaValidate>;
  validateTrigger?: ValidateTrigger;
  onMounted?: (form: FormInstance) => void;
  onFormValuesChange?: (payload: OnFormValuesChangePayload) => void;
  onUnmounted?: () => void;
}

export const useCreateForm = (schema: FormSchema, options: UseCreateFormOptions = {}) => {
  const { form, control } = createForm({
    validate: {
      ...createValidate(schema),
      ...options.validate,
    },
    validateTrigger: options.validateTrigger ?? ValidateTrigger.onBlur,
  });

  const model = new FormSchemaModel({
    type: 'object',
    ...schema,
    defaultValue: options.defaultValues,
  });

  if (options.onMounted) {
    options.onMounted({ model, form });
  }
  const disposable = control._formModel.onFormValuesChange((payload) => {
    if (options.onFormValuesChange) {
      options.onFormValuesChange(payload);
    }
  });
  onBeforeUnmount(() => {
    disposable.dispose();
    if (options.onUnmounted) {
      options.onUnmounted();
    }
  });

  return {
    form,
    control,
    model,
  };
};
