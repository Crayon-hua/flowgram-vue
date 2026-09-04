/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, provide, type PropType } from 'vue';

import type { FormSchemaModel } from '../model';
import { FieldModelKey } from '../contexts';
import { ReactiveField } from './reactive-field';

export interface ObjectFieldProps {
  model: FormSchemaModel;
}

export const ObjectField = defineComponent({
  name: 'ObjectField',
  props: {
    model: { type: Object as PropType<FormSchemaModel>, required: true },
  },
  setup(props, { slots }) {
    provide(FieldModelKey, props.model);
    return () => h(ReactiveField, null, () => slots.default?.());
  },
});
