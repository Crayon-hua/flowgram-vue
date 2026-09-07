/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';
import { I18n } from '@flowgram-vue/i18n';

import { JsonCodeEditor } from '@/components/code-editor';
import { ConditionPresetOp } from '@/components/condition-context/op';

import { type JsonSchemaTypeRegistry } from '../types';

export const arrayRegistry: Partial<JsonSchemaTypeRegistry> = {
  type: 'array',
  ConstantRenderer: defineComponent({
    name: 'ArrayConstantRenderer',
    props: ['value', 'onChange', 'readonly'],
    setup(props) {
      return () =>
        h(JsonCodeEditor, {
          mini: true,
          value: props.value,
          readonly: props.readonly,
          placeholder: I18n.t('Please Input Array'),
          onChange: (v: string) => props.onChange?.(v),
        });
    },
  }),
  conditionRule: {
    [ConditionPresetOp.IS_EMPTY]: null,
    [ConditionPresetOp.IS_NOT_EMPTY]: null,
    [ConditionPresetOp.CONTAINS]: { type: 'array', extra: { weak: true } },
    [ConditionPresetOp.NOT_CONTAINS]: { type: 'array', extra: { weak: true } },
    [ConditionPresetOp.EQ]: { type: 'array', extra: { weak: true } },
    [ConditionPresetOp.NEQ]: { type: 'array', extra: { weak: true } },
  },
};
