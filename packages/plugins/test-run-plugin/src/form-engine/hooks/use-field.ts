/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject } from 'vue';

import { useObserve } from '@flowgram-vue/reactive';

import { FieldModelKey } from '../contexts';

export const useFieldModel = () => {
  const model = inject(FieldModelKey);
  if (!model) {
    throw new Error('useFieldModel must be used within FieldModelKey provider');
  }
  return model;
};
export const useFieldState = () => useObserve(useFieldModel().state.value);
