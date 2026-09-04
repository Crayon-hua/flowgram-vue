/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { ContainerModule } from 'inversify';

import { JsonSchemaTypeManager } from './json-schema';
import { BaseTypeManager } from './base';

export const TypeManager = Symbol('TypeManager');

export const jsonSchemaContainerModule = new ContainerModule((bind) => {
  // Inversify `to()` is invariant; JsonSchemaTypeManager's CRTP generics don't
  // subtype the unbound BaseTypeManager constructor under tsc.
  bind(BaseTypeManager).to(
    JsonSchemaTypeManager as unknown as new () => InstanceType<typeof BaseTypeManager>
  ).inSingletonScope();
});
