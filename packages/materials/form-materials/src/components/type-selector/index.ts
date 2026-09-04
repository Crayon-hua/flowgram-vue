/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import TypeSelector from './type-selector.vue';
import { createInjectMaterial } from '@/shared/inject-material';

export { default as TypeSelector } from './type-selector.vue';
export const InjectTypeSelector = createInjectMaterial(TypeSelector);
export { getTypeSelectValue, parseTypeSelectValue, type TypeSelectorProps } from './types';
