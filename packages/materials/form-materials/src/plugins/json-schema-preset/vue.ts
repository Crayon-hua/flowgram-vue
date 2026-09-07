/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type PropType } from 'vue';
import {
  type IJsonSchema,
  useTypeManager as useOriginTypeManager,
  TypePresetProvider as OriginTypePresetProvider,
  JsonSchemaTypeManager,
} from '@flowgram-vue/json-schema';

import { type JsonSchemaTypeRegistry } from './types';
import { initRegistries, jsonSchemaTypePreset } from './type-definition';

initRegistries();

export const useTypeManager = () =>
  useOriginTypeManager() as unknown as JsonSchemaTypeManager<IJsonSchema, JsonSchemaTypeRegistry>;

export const JsonSchemaTypePresetProvider = defineComponent({
  name: 'JsonSchemaTypePresetProvider',
  props: {
    types: {
      type: Array as PropType<JsonSchemaTypeRegistry[]>,
      default: () => [],
    },
  },
  setup(props, { slots }) {
    return () =>
      h(
        OriginTypePresetProvider,
        { types: [...jsonSchemaTypePreset, ...props.types] },
        () => slots.default?.()
      );
  },
});
