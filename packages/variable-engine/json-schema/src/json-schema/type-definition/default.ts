/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, type VNode } from 'vue';

import { IJsonSchema, JsonSchemaTypeRegistryCreator } from '../types';
import { emptyVNode } from './svg-vnode';

export const defaultTypeDefinitionRegistry: JsonSchemaTypeRegistryCreator = ({ typeManager }) => ({
  type: 'default',

  label: '',

  icon: emptyVNode(),

  container: false,

  getJsonPaths: () => [],

  getDisplayIcon: (schema): VNode => typeManager.getTypeBySchema(schema)?.icon || emptyVNode(),

  getPropertiesParent: () => undefined,

  canAddField: () => false,

  getDefaultValue: () => undefined,

  getValueText: () => '',

  getStringValueByTypeSchema: (type: IJsonSchema): string | undefined => type.type,

  getTypeSchemaProperties: () => undefined,

  getDisplayLabel: (schema) =>
    h(
      'div',
      {
        style: {
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        },
      },
      [
        typeManager.getTypeBySchema(schema)?.label,
        h(
          'span',
          {
            style: {
              fontSize: '12px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            },
          },
          typeManager.getComplexText(schema)
        ),
      ]
    ),

  getDisplayText: (type: IJsonSchema) => typeManager.getComplexText(type),
});
