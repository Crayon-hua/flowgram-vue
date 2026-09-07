/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import {
  computed,
  defineComponent,
  inject,
  provide,
  unref,
  type ComputedRef,
  type InjectionKey,
  type PropType,
} from 'vue';

import { usePlaygroundContainer } from '@flowgram-vue/core';

import { BaseTypeManager, TypeRegistryCreator } from '../base';
import {
  IJsonSchema,
  jsonSchemaTypeManager,
  JsonSchemaTypeManager,
  JsonSchemaTypeRegistry,
} from '../json-schema';

export const TypePresetKey: InjectionKey<
  JsonSchemaTypeManager | ComputedRef<JsonSchemaTypeManager>
> = Symbol('TypePreset');

export const useTypeManager = () => {
  const typeManagerFromContext = inject(TypePresetKey, null);

  if (typeManagerFromContext) {
    return unref(typeManagerFromContext);
  }

  const container = usePlaygroundContainer();

  if (container?.isBound?.(BaseTypeManager)) {
    return container.get(BaseTypeManager);
  }

  // Global Singleton
  return jsonSchemaTypeManager;
};

export const TypePresetProvider = defineComponent({
  name: 'TypePresetProvider',
  props: {
    types: {
      type: Array as PropType<
        (
          | Partial<JsonSchemaTypeRegistry>
          | TypeRegistryCreator<
              IJsonSchema,
              JsonSchemaTypeRegistry,
              JsonSchemaTypeManager<IJsonSchema, JsonSchemaTypeRegistry>
            >
        )[]
      >,
      required: true,
    },
  },
  setup(props, { slots }) {
    const schemaManager = computed(() => {
      const typeManager = new JsonSchemaTypeManager();
      props.types.forEach((_type) => typeManager.register(_type));
      return typeManager;
    });

    provide(TypePresetKey, schemaManager);

    return () => slots.default?.();
  },
});
