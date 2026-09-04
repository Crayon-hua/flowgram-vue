/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, inject, type PropType } from 'vue';

import { useFormState } from '../hooks/use-form';
import { useFieldModel, useFieldState } from '../hooks/use-field';
import { ComponentsKey } from '../contexts';

export const ReactiveField = defineComponent({
  name: 'ReactiveField',
  props: {
    componentProps: { type: Object as PropType<Record<string, unknown>>, default: undefined },
    decoratorProps: { type: Object as PropType<Record<string, unknown>>, default: undefined },
  },
  setup(props, { slots }) {
    const formState = useFormState();
    const model = useFieldModel();
    const modelState = useFieldState();
    const components = inject(ComponentsKey, {});

    return () => {
      const disabled = modelState.disabled || formState.disabled;
      let children = slots.default?.();
      if (model.componentType && components[model.componentType]) {
        children = [
          h(
            components[model.componentType],
            {
              disabled,
              ...model.componentProps,
              ...props.componentProps,
            },
            () => slots.default?.()
          ),
        ];
      }
      if (!model.decoratorType || !components[model.decoratorType]) {
        return children;
      }
      return h(
        components[model.decoratorType],
        {
          type: model.type,
          required: model.required,
          ...model.decoratorProps,
          ...props.decoratorProps,
        },
        () => children
      );
    };
  },
});
