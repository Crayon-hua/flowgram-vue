/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, onScopeDispose, shallowRef, type ComputedRef } from 'vue';

import { ScopeAvailableData } from '../scope/datas';
import { useCurrentScope } from './scope-provider';

/**
 * Get the available variables in the current scope.
 * 获取作用域的可访问变量
 */
export function useScopeAvailable(params?: { autoRefresh?: boolean }): ComputedRef<ScopeAvailableData> {
  const { autoRefresh = true } = params || {};

  const scope = useCurrentScope({ strict: true });
  const tick = shallowRef(0);

  if (autoRefresh) {
    const disposable = scope.available.onListOrAnyVarChange(() => {
      tick.value += 1;
    });
    onScopeDispose(() => disposable.dispose());
  }

  return computed(() => {
    tick.value;
    return scope.available;
  });
}
