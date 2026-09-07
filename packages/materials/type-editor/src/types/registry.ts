/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { VNode } from 'vue';
import { IJsonSchema, JsonSchemaTypeRegistry } from '@flowgram-vue/json-schema';

export interface TypeInputConfig<TypeSchema extends Partial<IJsonSchema>> {
  canEnter?: boolean;
  getProps?: (typeSchema: TypeSchema) => Record<string, unknown>;
}

export interface FlowSchemaInitCtx {
  enum?: string[];
}

export interface TypeInputContext<TypeSchema extends Partial<IJsonSchema>> {
  value?: unknown;
  onChange: (newVal: unknown) => void;
  type: TypeSchema;
  onSubmit: () => void;
}

export interface TypeCascaderConfig<TypeSchema extends Partial<IJsonSchema>> {
  customCascaderPanel?: (ctx: {
    typeSchema: TypeSchema;
    onChange: (typeSchema: TypeSchema) => void;
    onFocus?: () => void;
    onBlur?: () => void;
  }) => VNode;
  unClosePanelAfterSelect?: boolean;
  generateInitCtx?: (typeSchema: TypeSchema) => FlowSchemaInitCtx;
}

export interface TypeEditorRegistry<TypeSchema extends Partial<IJsonSchema>>
  extends JsonSchemaTypeRegistry<TypeSchema> {
  defaultEditable?: true | string;
  customDisabled?: (ctx: { level: number; parentType: string; parentTypes: string[] }) => string;
  typeInputConfig?: TypeInputConfig<TypeSchema>;
  typeCascaderConfig?: TypeCascaderConfig<TypeSchema>;
  formatDefault?: (val: unknown, type: IJsonSchema) => IJsonSchema;
  deFormatDefault?: (val: unknown) => unknown;
  childrenDefaultEditable?: (type: TypeSchema) => true | string;
  childrenValueEditable?: (type: TypeSchema) => true | string;
  getInputNode?: (ctx: TypeInputContext<TypeSchema>) => VNode;
  customChildOptionValue?: () => string[];
  getItemTypes?: (ctx: {
    level: number;
    parentTypes?: string[];
  }) => Array<{ type: string; disabled?: string }>;
}
