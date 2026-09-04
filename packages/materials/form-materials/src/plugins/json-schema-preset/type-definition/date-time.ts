/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';
import { format } from 'date-fns';

import { FgInput } from '@/ui';
import { ConditionPresetOp } from '@/components/condition-context/op';

import { type JsonSchemaTypeRegistry } from '../types';

const DATE_TIME_FORMAT = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'";

const stringifyDateTime = (value: unknown) => {
  if (value === null || value === undefined || value === '') {
    return '';
  }

  const date =
    value instanceof Date
      ? value
      : typeof value === 'number'
        ? new Date(value)
        : new Date(String(value));

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return format(date, DATE_TIME_FORMAT);
};

export const dateTimeRegistry: Partial<JsonSchemaTypeRegistry> = {
  type: 'date-time',
  ConstantRenderer: defineComponent({
    name: 'DateTimeConstantRenderer',
    props: ['value', 'onChange', 'readonly', 'schema'],
    setup(props) {
      return () =>
        h(FgInput, {
          type: 'datetime-local',
          value: props.value,
          disabled: props.readonly,
          onChange: (v: string) => props.onChange?.(stringifyDateTime(v)),
        });
    },
  }),
  conditionRule: {
    [ConditionPresetOp.EQ]: { type: 'date-time' },
    [ConditionPresetOp.NEQ]: { type: 'date-time' },
    [ConditionPresetOp.GT]: { type: 'date-time' },
    [ConditionPresetOp.GTE]: { type: 'date-time' },
    [ConditionPresetOp.LT]: { type: 'date-time' },
    [ConditionPresetOp.LTE]: { type: 'date-time' },
    [ConditionPresetOp.IS_EMPTY]: null,
    [ConditionPresetOp.IS_NOT_EMPTY]: null,
  },
};
