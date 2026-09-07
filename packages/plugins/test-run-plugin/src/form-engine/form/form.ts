/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type PropType, type VNode } from 'vue';

import { Form } from '@flowgram-vue/form';

import { FormSchema, FormComponents } from '../types';
import { useCreateForm, type UseCreateFormOptions } from '../hooks';
import { createSchemaField } from '../fields';

const SchemaField = createSchemaField({});

export type FormEngineProps = {
  /** Form schema */
  schema: FormSchema;
  /** form material map */
  components?: FormComponents;
  children?: VNode | VNode[] | null;
} & UseCreateFormOptions;

export const FormEngine = defineComponent({
  name: 'FormEngine',
  props: {
    schema: { type: Object as PropType<FormSchema>, required: true },
    components: { type: Object as PropType<FormComponents>, default: undefined },
    defaultValues: { default: undefined },
    validate: { type: Object, default: undefined },
    validateTrigger: { default: undefined },
    onMounted: { type: Function as PropType<UseCreateFormOptions['onMounted']>, default: undefined },
    onFormValuesChange: {
      type: Function as PropType<UseCreateFormOptions['onFormValuesChange']>,
      default: undefined,
    },
    onUnmounted: {
      type: Function as PropType<UseCreateFormOptions['onUnmounted']>,
      default: undefined,
    },
  },
  setup(props, { slots }) {
    const { model, control } = useCreateForm(props.schema, {
      defaultValues: props.defaultValues,
      validate: props.validate as UseCreateFormOptions['validate'],
      validateTrigger: props.validateTrigger as UseCreateFormOptions['validateTrigger'],
      onMounted: props.onMounted,
      onFormValuesChange: props.onFormValuesChange,
      onUnmounted: props.onUnmounted,
    });

    return () =>
      h(Form, { control }, () =>
        h(SchemaField, { model, components: props.components }, () => slots.default?.())
      );
  },
});
