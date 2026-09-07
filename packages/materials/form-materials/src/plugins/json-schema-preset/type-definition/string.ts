/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';
import { I18n } from '@flowgram-vue/i18n';

import { FgInput, FgTextarea } from '@/ui';
import { ConditionPresetOp } from '@/components/condition-context/op';

import { type JsonSchemaTypeRegistry } from '../types';

export const stringRegistry: Partial<JsonSchemaTypeRegistry> = {
  type: 'string',
  ConstantRenderer: defineComponent({
    name: 'StringConstantRenderer',
    props: ['value', 'onChange', 'readonly', 'schema', 'enableMultiLineStr', 'placeholder'],
    setup(props) {
      return () =>
        props.enableMultiLineStr
          ? h(FgTextarea, {
              value: props.value,
              disabled: props.readonly,
              placeholder: props.placeholder || I18n.t('Please Input String'),
              onChange: (v: string) => props.onChange?.(v),
            })
          : h(FgInput, {
              value: props.value,
              disabled: props.readonly,
              placeholder: props.placeholder || I18n.t('Please Input String'),
              onChange: (v: string) => props.onChange?.(v),
            });
    },
  }),
  conditionRule: {
    [ConditionPresetOp.EQ]: { type: 'string' },
    [ConditionPresetOp.NEQ]: { type: 'string' },
    [ConditionPresetOp.CONTAINS]: { type: 'string' },
    [ConditionPresetOp.NOT_CONTAINS]: { type: 'string' },
    [ConditionPresetOp.IN]: {
      type: 'array',
      items: { type: 'string' },
    },
    [ConditionPresetOp.NIN]: {
      type: 'array',
      items: { type: 'string' },
    },
    [ConditionPresetOp.IS_EMPTY]: null,
    [ConditionPresetOp.IS_NOT_EMPTY]: null,
  },
};
