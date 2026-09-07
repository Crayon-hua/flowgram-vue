/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';
import { I18n } from '@flowgram-vue/i18n';

import { FgSelect } from '@/ui';
import { ConditionPresetOp } from '@/components/condition-context/op';

import { type JsonSchemaTypeRegistry } from '../types';

export const booleanRegistry: Partial<JsonSchemaTypeRegistry> = {
  type: 'boolean',
  ConstantRenderer: defineComponent({
    name: 'BooleanConstantRenderer',
    props: ['value', 'onChange', 'readonly', 'schema'],
    setup(props) {
      return () =>
        h(FgSelect, {
          value: props.value ? 1 : 0,
          disabled: props.readonly,
          placeholder: I18n.t('Please Select Boolean'),
          options: [
            { label: I18n.t('True'), value: 1 },
            { label: I18n.t('False'), value: 0 },
          ],
          onChange: (v: string | number) => props.onChange?.(!!v),
        });
    },
  }),
  conditionRule: {
    [ConditionPresetOp.EQ]: { type: 'boolean' },
    [ConditionPresetOp.NEQ]: { type: 'boolean' },
    [ConditionPresetOp.IS_TRUE]: null,
    [ConditionPresetOp.IS_FALSE]: null,
    [ConditionPresetOp.IN]: {
      type: 'array',
      items: { type: 'boolean' },
    },
    [ConditionPresetOp.NIN]: {
      type: 'array',
      items: { type: 'boolean' },
    },
  },
};
