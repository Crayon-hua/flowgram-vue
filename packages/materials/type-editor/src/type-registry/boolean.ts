/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';
import { IJsonSchema, JsonSchemaTypeRegistryCreator } from '@flowgram-vue/json-schema';

import { TypeInputContext } from '../types';

export const booleanRegistryCreator: JsonSchemaTypeRegistryCreator = () => ({
  type: 'boolean',
  getInputNode({ value, onChange, onSubmit }: TypeInputContext<IJsonSchema>) {
    return h(
      'select',
      {
        class: 'fg-type-select',
        value: Number(value),
        onChange: (e: Event) => {
          onChange(Boolean(Number((e.target as HTMLSelectElement).value)));
          onSubmit();
        },
      },
      [
        h('option', { value: 1 }, 'True'),
        h('option', { value: 0 }, 'False'),
      ]
    );
  },
});
