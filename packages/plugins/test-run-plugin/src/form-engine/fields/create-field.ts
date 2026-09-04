/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type PropType } from 'vue';

import { SchemaField, type SchemaFieldProps } from './schema-field';
import { FormComponents } from '../types';

type InnerSchemaFieldProps = Omit<SchemaFieldProps, 'components'> &
  Pick<Partial<SchemaFieldProps>, 'components'>;

export interface CreateSchemaFieldOptions {
  components?: FormComponents;
}
export const createSchemaField = (options: CreateSchemaFieldOptions) => {
  const InnerSchemaField = defineComponent({
    name: 'InnerSchemaField',
    props: {
      model: { type: Object as PropType<InnerSchemaFieldProps['model']>, required: true },
      components: { type: Object as PropType<FormComponents>, default: undefined },
    },
    setup(props, { slots }) {
      return () =>
        h(
          SchemaField,
          {
            model: props.model,
            components: {
              ...options.components,
              ...props.components,
            },
          },
          () => slots.default?.()
        );
    },
  });

  return InnerSchemaField;
};
