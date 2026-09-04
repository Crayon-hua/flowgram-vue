/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, onScopeDispose, shallowRef, type ComputedRef } from 'vue';

import { VariableDeclaration } from '../ast';
import { useCurrentScope } from './scope-provider';

/**
 * Get output variable list in the current scope.
 *
 * - The composable is reactive to variable list or any variables change.
 */
export function useOutputVariables(): ComputedRef<VariableDeclaration[]> {
  const scope = useCurrentScope();
  const tick = shallowRef(0);

  if (!scope) {
    throw new Error(
      '[useOutputVariables]: No scope found, useOutputVariables must be used in <ScopeProvider>'
    );
  }

  const disposable = scope.output.onListOrAnyVarChange(() => {
    tick.value += 1;
  });

  onScopeDispose(() => disposable.dispose());

  return computed(() => {
    tick.value;
    return scope.output.variables;
  });
}
