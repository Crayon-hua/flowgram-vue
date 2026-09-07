/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';
import { I18n } from '@flowgram-vue/i18n';

import { JsonCodeEditor } from '@/components/code-editor';
import { ConditionPresetOp } from '@/components/condition-context/op';

import { type JsonSchemaTypeRegistry } from '../types';

export const objectRegistry: Partial<JsonSchemaTypeRegistry> = {
  type: 'object',
  ConstantRenderer: defineComponent({
    name: 'ObjectConstantRenderer',
    props: ['value', 'onChange', 'readonly'],
    setup(props) {
      return () =>
        h(JsonCodeEditor, {
          mini: true,
          value: props.value,
          readonly: props.readonly,
          placeholder: I18n.t('Please Input Object'),
          onChange: (v: string) => props.onChange?.(v),
        });
    },
  }),
  conditionRule: {
    [ConditionPresetOp.IS_EMPTY]: null,
    [ConditionPresetOp.IS_NOT_EMPTY]: null,
  },
};
