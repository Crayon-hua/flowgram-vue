/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, provide, type PropType } from 'vue';

import type { FormComponents } from '../types';
import { FormSchemaModel } from '../model';
import { ComponentsKey, FormModelKey } from '../contexts';
import { RecursionField } from './recursion-field';

export interface SchemaFieldProps {
  model: FormSchemaModel;
  components?: FormComponents;
}

export const SchemaField = defineComponent({
  name: 'SchemaField',
  props: {
    model: { type: Object as PropType<FormSchemaModel>, required: true },
    components: { type: Object as PropType<FormComponents>, default: () => ({}) },
  },
  setup(props, { slots }) {
    provide(ComponentsKey, props.components || {});
    provide(FormModelKey, props.model);
    return () => [h(RecursionField, { model: props.model }), slots.default?.()];
  },
});
