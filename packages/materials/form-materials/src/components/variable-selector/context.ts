/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, defineComponent, inject, provide, type InjectionKey, type PropType, type VNode } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';
import { BaseVariableField } from '@flowgram-vue/variable-core';

type VariableField = BaseVariableField<{
  icon?: string | VNode;
  title?: string;
  disabled?: boolean;
}>;

export interface VariableSelectorContextValue {
  includeSchema?: IJsonSchema | IJsonSchema[];
  excludeSchema?: IJsonSchema | IJsonSchema[];
  skipVariable?: (variable: VariableField) => boolean;
}

const VariableSelectorContextKey: InjectionKey<VariableSelectorContextValue> =
  Symbol('VariableSelectorContext');

export const useVariableSelectorContext = () =>
  inject(VariableSelectorContextKey, {} as VariableSelectorContextValue);

export const VariableSelectorProvider = defineComponent({
  name: 'VariableSelectorProvider',
  props: {
    skipVariable: { type: Function as PropType<(variable?: BaseVariableField) => boolean> },
    includeSchema: { type: [Object, Array] as PropType<IJsonSchema | IJsonSchema[]> },
    excludeSchema: { type: [Object, Array] as PropType<IJsonSchema | IJsonSchema[]> },
  },
  setup(props, { slots }) {
    const context = computed(() => ({
      skipVariable: props.skipVariable,
      includeSchema: props.includeSchema,
      excludeSchema: props.excludeSchema,
    }));
    provide(VariableSelectorContextKey, context as unknown as VariableSelectorContextValue);
    return () => slots.default?.();
  },
});
