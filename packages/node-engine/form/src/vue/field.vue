<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import {
  cloneVNode,
  defineComponent,
  isVNode,
  onBeforeUnmount,
  provide,
  type PropType,
  type VNode,
} from 'vue';
import { isFunction } from 'lodash-es';
import { DisposableCollection, useRefresh } from '@flowgram-vue/utils';
import { useReadonlyReactiveState } from '@flowgram-vue/reactive';

import { toField, toFieldState } from '../core/to-field';
import { FieldModelState, FieldName, FieldRenderProps } from '../types/field';
import { FormModelState } from '../types';
import { toFormState } from '../core/to-form';
import { useFormModel } from '../composables/use-form-model';
import { FieldModelKey } from './context';

export default defineComponent({
  name: 'Field',
  props: {
    name: { type: String, required: true },
    defaultValue: { default: undefined },
    render: {
      type: Function as PropType<(props: FieldRenderProps<any>) => VNode>,
      default: undefined,
    },
    deps: { type: Array as PropType<FieldName[]>, default: undefined },
  },
  setup(props, { slots }) {
    const formModel = useFormModel();
    const fieldModel = formModel.getField(props.name) || formModel.createField(props.name);
    const field = toField(fieldModel);

    const fieldModelState = useReadonlyReactiveState<FieldModelState>(fieldModel.reactiveState);
    const formModelState = useReadonlyReactiveState<FormModelState>(formModel.reactiveState);
    const fieldState = toFieldState(fieldModelState);
    const formState = toFormState(formModelState);
    const refresh = useRefresh();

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

      const slotProps: FieldRenderProps<any> = { field, fieldState, formState };

      if (props.render) {
        return props.render(slotProps);
      }

      const slot = slots.default;
      if (isFunction(slot)) {
        const children = slot(slotProps);
        if (Array.isArray(children) && children.length === 1 && isVNode(children[0])) {
          return cloneVNode(children[0], {
            value: field.value,
            onInput: field.onChange,
            onChange: field.onChange,
            onFocus: field.onFocus,
            onBlur: field.onBlur,
            name: field.name,
          });
        }
        return children;
      }

      return null;
    };
  },
});
</script>
