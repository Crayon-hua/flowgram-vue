/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';
import { IJsonSchema, JsonSchemaTypeRegistryCreator } from '@flowgram-vue/json-schema';

export const arrayRegistryCreator: JsonSchemaTypeRegistryCreator = ({ typeManager }) => ({
  type: 'array',
  getDisplayLabel: (type: IJsonSchema) => {
    const config = typeManager.getTypeBySchema(type);
    return h('span', { class: 'fg-type-label' }, [
      config?.getDisplayIcon(type) || config?.icon,
      h('span', { class: 'fg-type-label-text' }, typeManager.getComplexText(type)),
    ]);
  },
});
