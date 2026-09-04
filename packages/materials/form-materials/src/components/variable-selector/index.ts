/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import VariableSelector from './variable-selector.vue';
import { createInjectMaterial } from '@/shared';

export { default as VariableSelector } from './variable-selector.vue';
export const InjectVariableSelector = createInjectMaterial(VariableSelector);
export { VariableSelectorProvider, useVariableSelectorContext } from './context';
export { useVariableTree } from './use-variable-tree';
export type { VariableSelectorProps } from './types';
