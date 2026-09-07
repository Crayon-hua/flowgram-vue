/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';
import { JsonSchemaTypeRegistryCreator } from '@flowgram-vue/json-schema';

export const objectRegistryCreator: JsonSchemaTypeRegistryCreator = () => ({
  type: 'object',
  getInputNode: () =>
    h('div', { class: 'fg-type-unsupported' }, 'Not Supported'),
});
