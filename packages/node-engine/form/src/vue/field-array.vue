<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { defineComponent, h, onBeforeUnmount, provide, type PropType, type VNode } from 'vue';
import { isFunction } from 'lodash-es';
import { DisposableCollection, useRefresh } from '@flowgram-vue/utils';
import { useReadonlyReactiveState } from '@flowgram-vue/reactive';

import {
  FieldArrayRenderProps,
  FieldModelState,
  FieldName,
  FieldValue,
} from '../types/field';
import { FormModelState } from '../types';
import { toFieldArray } from '../core/to-field-array';
import { FieldArrayModel } from '../core/field-array-model';
import { toFieldState, toFormState } from '../core';
import { useFormModel } from '../composables/use-form-model';
import { FieldModelKey } from './context';

export default defineComponent({
  name: 'FieldArray',
  props: {
    name: { type: String, required: true },
    defaultValue: { type: Array, default: undefined },
    render: {
      type: Function as PropType<(props: FieldArrayRenderProps<any>) => VNode>,
      default: undefined,
    },
    deps: { type: Array as PropType<FieldName[]>, default: undefined },
  },
  setup(props, { slots }) {
    const formModel = useFormModel();
    const fieldModel =
      formModel.getField<FieldArrayModel<FieldValue>>(props.name) ||
      (formModel.createFieldArray(props.name) as FieldArrayModel<any>);

    const field = toFieldArray(fieldModel);
    const refresh = useRefresh();

    const fieldModelState = useReadonlyReactiveState<FieldModelState>(fieldModel.reactiveState);
    const formModelState = useReadonlyReactiveState<FormModelState>(formModel.reactiveState);
    const fieldState = toFieldState(fieldModelState);
    const formState = toFormState(formModelState);

    const bind = () => {
      if (fieldModel.disposed) {
        refresh();
        return () => {};
      }
      fieldModel.renderCount = fieldModel.renderCount + 1;

      if (!formModel.getValueIn(props.name) !== undefined && props.defaultValue !== undefined) {
        formModel.setInitValueIn(props.name, props.defaultValue);
        refresh();
      }

      const disposableCollection = new DisposableCollection();

      disposableCollection.push(
        fieldModel.onValueChange(() => {
          refresh();
        })
      );

      if (props.deps) {
        props.deps.forEach((dep) => {
          const disposable = formModel.getField(dep)?.onValueChange(() => {
            refresh();
          });
          if (disposable) {
            disposableCollection.push(disposable);
          }
        });
      }

      return () => {
        disposableCollection.dispose();

        if (fieldModel.renderCount > 1) {
          fieldModel.renderCount = fieldModel.renderCount - 1;
        } else {
          const newFieldModel = formModel.getField(fieldModel.name);
          if (newFieldModel === fieldModel) fieldModel.dispose();
        }
      };
    };

    const unbind = bind();
    onBeforeUnmount(unbind);

    provide(FieldModelKey, fieldModel);

    return () => {
      if (fieldModel.disposed) {
        return null;
      }

      const slotProps: FieldArrayRenderProps<any> = { field, fieldState, formState };

      if (props.render && isFunction(props.render)) {
        return props.render(slotProps);
      }

      const slot = slots.default;
      if (isFunction(slot)) {
        return slot(slotProps);
      }

      return h('span', 'Invalid Array render');
    };
  },
});
</script>
