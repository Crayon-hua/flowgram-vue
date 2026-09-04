/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';

import { FgSelect } from '@/ui';

import { type JsonSchemaTypeRegistry } from '../types';

export const enumRegistry: Partial<JsonSchemaTypeRegistry> = {
  type: 'enum',
  parentType: [],
  ConstantRenderer: defineComponent({
    name: 'EnumConstantRenderer',
    props: ['value', 'onChange', 'readonly', 'schema'],
    setup(props) {
      return () =>
        h(FgSelect, {
          value: props.value,
          disabled: props.readonly,
          options: (props.schema?.enum || []).map((value: string | number) => ({
            label: `${value}`,
            value,
          })),
          onChange: (v: string | number) => props.onChange?.(v),
        });
    },
  }),
};
