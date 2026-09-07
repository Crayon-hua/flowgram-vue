/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject } from 'vue';

import { useObserve } from '@flowgram-vue/reactive';

import { FormModelKey } from '../contexts';

export const useFormModel = () => {
  const model = inject(FormModelKey);
  if (!model) {
    throw new Error('useFormModel must be used within FormModelKey provider');
  }
  return model;
};
export const useFormState = () => useObserve(useFormModel().state.value);
