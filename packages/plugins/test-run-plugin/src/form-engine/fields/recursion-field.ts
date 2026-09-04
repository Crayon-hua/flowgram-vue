/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type PropType, type VNode } from 'vue';

import { FormSchemaModel } from '../model';
import { ObjectField } from './object-field';
import { GeneralField } from './general-field';

export const RecursionField = defineComponent({
  name: 'RecursionField',
  props: {
    model: { type: Object as PropType<FormSchemaModel>, required: true },
  },
  setup(props): () => VNode {
    return () => {
      const properties = props.model.getPropertyList();
      if (props.model.type !== 'object') {
        return h(GeneralField, { model: props.model });
      }
      return h(ObjectField, { model: props.model }, () =>
        properties.map((item) => h(RecursionField, { key: item.uniqueName, model: item }))
      );
    };
  },
});
