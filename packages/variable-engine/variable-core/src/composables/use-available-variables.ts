/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, onScopeDispose, shallowRef, type ComputedRef } from 'vue';

import { useService } from '@flowgram-vue/core';

import { VariableDeclaration } from '../ast';
import { VariableEngine } from '../variable-engine';
import { useCurrentScope } from './scope-provider';

/**
 * Get available variable list in the current scope.
 *
 * - If no scope, return global variable list.
 * - The composable is reactive to variable list or any variables change.
 */
export function useAvailableVariables(): ComputedRef<VariableDeclaration[]> {
  const scope = useCurrentScope();
  const variableEngine: VariableEngine = useService(VariableEngine);
  const tick = shallowRef(0);

  const disposable = !scope
    ? variableEngine.globalVariableTable.onListOrAnyVarChange(() => {
        tick.value += 1;
      })
    : scope.available.onDataChange(() => {
        tick.value += 1;
      });

  onScopeDispose(() => disposable.dispose());

  return computed(() => {
    tick.value;
    return scope ? scope.available.variables : variableEngine.globalVariableTable.variables;
  });
}
