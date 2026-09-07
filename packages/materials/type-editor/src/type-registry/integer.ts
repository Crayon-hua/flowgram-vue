/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';
import { IJsonSchema, JsonSchemaTypeRegistryCreator } from '@flowgram-vue/json-schema';

import { TypeInputContext } from '../types';

export const integerRegistryCreator: JsonSchemaTypeRegistryCreator = () => ({
  type: 'integer',
  getInputNode({ value, onChange, onSubmit }: TypeInputContext<IJsonSchema>) {
    return h('input', {
      class: 'fg-type-input',
      type: 'number',
      step: 1,
      autofocus: true,
      value: value as number,
      onInput: (e: Event) => onChange(parseInt((e.target as HTMLInputElement).value, 10)),
      onBlur: onSubmit,
    });
  },
});
