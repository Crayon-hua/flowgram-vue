/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';
import { I18n } from '@flowgram-vue/i18n';

import { FgInput } from '@/ui';
import { ConditionPresetOp } from '@/components/condition-context/op';

import { type JsonSchemaTypeRegistry } from '../types';

export const integerRegistry: Partial<JsonSchemaTypeRegistry> = {
  type: 'integer',
  ConstantRenderer: defineComponent({
    name: 'IntegerConstantRenderer',
    props: ['value', 'onChange', 'readonly', 'schema', 'placeholder'],
    setup(props) {
      return () =>
        h(FgInput, {
          type: 'number',
          value: props.value,
          disabled: props.readonly,
          placeholder: props.placeholder || I18n.t('Please Input Integer'),
          onChange: (v: string) =>
            props.onChange?.(v === '' ? undefined : Math.trunc(Number(v))),
        });
    },
  }),
  conditionRule: {
    [ConditionPresetOp.EQ]: { type: 'number' },
    [ConditionPresetOp.NEQ]: { type: 'number' },
    [ConditionPresetOp.GT]: { type: 'number' },
    [ConditionPresetOp.GTE]: { type: 'number' },
    [ConditionPresetOp.LT]: { type: 'number' },
    [ConditionPresetOp.LTE]: { type: 'number' },
    [ConditionPresetOp.IN]: {
      type: 'array',
      extra: { weak: true },
    },
    [ConditionPresetOp.NIN]: {
      type: 'array',
      extra: { weak: true },
    },
  },
};
