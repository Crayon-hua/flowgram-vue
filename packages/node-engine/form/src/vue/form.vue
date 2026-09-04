<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { defineComponent, h, onBeforeUnmount, provide, type PropType, type VNode } from 'vue';

import { createForm } from '../core/create-form';
import { toForm } from '../core/to-form';
import type { FormControl, FormOptions, FormRenderProps } from '../types/form';
import { FormModelKey } from './context';

const FormContentRender = defineComponent({
  name: 'FormContentRender',
  props: {
    form: { type: Object, required: true },
    render: { type: Function as PropType<(props: FormRenderProps<any>) => any>, required: true },
  },
  setup(props) {
    return () => props.render({ form: props.form });
  },
});

export default defineComponent({
  name: 'Form',
  props: {
    keepModelOnUnMount: { type: Boolean, default: false },
    control: { type: Object as PropType<FormControl<any>>, default: undefined },
    initialValues: { type: Object, default: undefined },
    validateTrigger: { type: String, default: undefined },
    validate: { type: [Object, Function], default: undefined },
    context: { type: Object, default: undefined },
  },
  setup(props, { slots }) {
    const restOptions: FormOptions = {
      initialValues: props.initialValues,
      validateTrigger: props.validateTrigger as FormOptions['validateTrigger'],
      validate: props.validate as FormOptions['validate'],
      context: props.context,
    };
    const { _formModel: formModel } = props.control ? props.control : createForm(restOptions).control;

    onBeforeUnmount(() => {
      if (!props.keepModelOnUnMount) {
        formModel.dispose();
      }
    });

    const form = toForm(formModel);
    provide(FormModelKey, formModel);

    return () => {
      const slot = slots.default;
      if (!slot) {
        return null;
      }
      return h(FormContentRender, { form, render: slot as (p: FormRenderProps<any>) => VNode });
    };
  },
});
</script>
