/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { injectable } from 'inversify';
import { JsonSchemaTypeManager, IJsonSchema } from '@flowgram-vue/json-schema';

import { TypeEditorRegistry } from '../types';

@injectable()
export class TypeEditorRegistryManager<
  TypeSchema extends Partial<IJsonSchema>
> extends JsonSchemaTypeManager<TypeSchema, TypeEditorRegistry<TypeSchema>> {}
