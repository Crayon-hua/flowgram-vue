/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Component } from 'vue';
import {
  type IJsonSchema,
  JsonSchemaTypeRegistry as OriginJsonSchemaTypeRegistry,
} from '@flowgram-vue/json-schema';

import { IConditionRule, IConditionRuleFactory } from '@/components/condition-context/types';

export interface ConstantRendererProps<Value = any> {
  value?: Value;
  onChange?: (value: Value) => void;
  readonly?: boolean;
  schema?: IJsonSchema;
  [key: string]: any;
}

export interface JsonSchemaTypeRegistry<Value = any> extends OriginJsonSchemaTypeRegistry {
  ConstantRenderer: Component;
  conditionRule?: IConditionRule | IConditionRuleFactory;
}
