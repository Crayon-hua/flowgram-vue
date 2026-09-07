/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';
import { IJsonSchema, JsonSchemaTypeRegistryCreator } from '@flowgram-vue/json-schema';

import { TypeInputContext } from '../types';

export const stringRegistryCreator: JsonSchemaTypeRegistryCreator = () => ({
  type: 'string',
  getInputNode: ({ value, onChange, onSubmit }: TypeInputContext<IJsonSchema>) =>
    h('input', {
      class: 'fg-type-input',
      autofocus: true,
      value: value as string,
      onInput: (e: Event) => onChange((e.target as HTMLInputElement).value),
      onBlur: onSubmit,
    }),
});
