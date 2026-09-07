/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { IJsonSchema } from '@flowgram-vue/json-schema';

import { IFlowConstantRefValue } from '@/shared';

export interface DBConditionRowValueType {
  left?: string;
  operator?: string;
  right?: IFlowConstantRefValue;
}

export interface DBConditionOptionType {
  label: string | import('vue').VNode;
  value: string;
  schema: IJsonSchema;
}
