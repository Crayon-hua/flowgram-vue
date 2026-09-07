/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, ref } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import { TypeEditorProvider } from '../../contexts';
import TypeSelectorInner from './type-selector.vue';
import type { DisableTypeInfo } from '../../types';
import type { TypeRegistryCreatorsAdapter } from '../../contexts';

export const TypeSelector = defineComponent({
  name: 'TypeSelector',
  props: {
    value: Object as () => IJsonSchema,
    disableTypes: Array as () => DisableTypeInfo[],
    defaultOpen: Boolean,
    disabled: Boolean,
    typeRegistryCreators: Array as () => TypeRegistryCreatorsAdapter<IJsonSchema>[],
  },
  emits: ['change', 'dropdownVisibleChange', 'blur'],
  setup(props, { emit }) {
    const ready = ref(false);
    return () =>
      h(
        TypeEditorProvider,
        {
          typeRegistryCreators: props.typeRegistryCreators,
          onInit: () => {
            ready.value = true;
          },
        },
        () =>
          ready.value
            ? h(TypeSelectorInner, {
                value: props.value,
                disableTypes: props.disableTypes,
                defaultOpen: props.defaultOpen,
                disabled: props.disabled,
                typeRegistryCreators: props.typeRegistryCreators,
                onChange: (val: IJsonSchema | undefined, ctx: { source: string }) =>
                  emit('change', val, ctx),
                onDropdownVisibleChange: (v: boolean) => emit('dropdownVisibleChange', v),
                onBlur: () => emit('blur'),
              })
            : null
      );
  },
});
