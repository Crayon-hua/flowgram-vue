/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import DynamicValueInput from './dynamic-value-input.vue';
import { createInjectMaterial } from '@/shared';

export { default as DynamicValueInput } from './dynamic-value-input.vue';
export const InjectDynamicValueInput = createInjectMaterial(DynamicValueInput);
