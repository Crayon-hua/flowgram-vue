/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { getCurrentInstance, shallowRef } from 'vue';

export function useRefresh(defaultValue?: any): (v?: any) => void {
  const instance = getCurrentInstance();
  const state = shallowRef<any>(defaultValue);
  return (v?: any) => {
    state.value = v !== undefined ? v : {};
    instance?.proxy?.$forceUpdate();
  };
}
