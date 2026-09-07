/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, provide, type PropType } from 'vue';

import { Field, type FieldRenderProps } from '@flowgram-vue/form';

import { ReactiveField } from './reactive-field';
import type { FormSchemaModel } from '../model';
import { FieldModelKey } from '../contexts';

export interface GeneralFieldProps {
  model: FormSchemaModel;
}

export const GeneralField = defineComponent({
  name: 'GeneralField',
  props: {
    model: { type: Object as PropType<FormSchemaModel>, required: true },
  },
  setup(props) {
    provide(FieldModelKey, props.model);
    return () =>
      h(Field, {
        name: props.model.uniqueName,
        defaultValue: props.model.defaultValue,
        render: ({ field, fieldState }: FieldRenderProps<any>) =>
          h(ReactiveField, {
            componentProps: {
              value: field.value,
              onChange: field.onChange,
              onFocus: field.onFocus,
              onBlur: field.onBlur,
              ...fieldState,
            },
            decoratorProps: fieldState,
          }),
      });
  },
});
