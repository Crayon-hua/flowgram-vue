/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { InjectionKey } from 'vue';

import type { FieldModel } from '../core/field-model';
import type { FormModel } from '../core/form-model';

export const FormModelKey: InjectionKey<FormModel> = Symbol('FormModel');
export const FieldModelKey: InjectionKey<FieldModel> = Symbol('FieldModel');
