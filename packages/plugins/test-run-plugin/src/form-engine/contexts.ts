/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { InjectionKey } from 'vue';

import type { FormComponents } from './types';
import type { FormSchemaModel } from './model';

/** Model context for each form item */
export const FieldModelKey: InjectionKey<FormSchemaModel> = Symbol('FieldModelContext');
/** The form's model context */
export const FormModelKey: InjectionKey<FormSchemaModel> = Symbol('FormModelContext');
/** Context of material component map */
export const ComponentsKey: InjectionKey<FormComponents> = Symbol('ComponentsContext');
