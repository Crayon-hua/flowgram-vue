/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Component, VNode } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import { TypeEditorRegistryManager } from '../services/type-registry-manager';
import { type TypeEditorService } from '../services';

export interface TypeEditorPos {
  x: number;
  y: number;
}

export interface TypeEditorDropInfo {
  rowDataId: string;
  indent: number;
  index: number;
}

export interface TypeChangeContext {
  type: TypeEditorColumnType;
  oldValue: unknown;
  newValue: unknown;
}

export interface RenderProps<TypeSchema extends Partial<IJsonSchema>> {
  rowData: TypeEditorRowData<TypeSchema>;
  readonly?: boolean;
  onViewMode: () => void;
  typeEditor: TypeEditorService<TypeSchema>;
  onChildrenVisibleChange: (rowDataKey: string, newVal: boolean) => void;
  onChange: () => void;
  onPaste?: (typeSchema?: TypeSchema) => TypeSchema | undefined;
  onFieldChange?: (ctx: TypeChangeContext) => void;
  onEditMode: () => void;
  dragSource?: HTMLElement | null;
  error: boolean;
  onError?: (msg: string[]) => void;
  unOpenKeys: Record<string, boolean>;
  config: Omit<TypeEditorColumnViewConfig, 'type' | 'visible'>;
}

export interface ShortcutContext<TypeSchema extends Partial<IJsonSchema>> {
  value: unknown;
  rowData: TypeEditorRowData<TypeSchema>;
  onChange: () => void;
  onRemoveEmptyLine: (id: string) => void;
  typeEditor: TypeEditorService<TypeSchema>;
  onError?: (msg?: string) => void;
  typeDefinitionService: TypeEditorRegistryManager<TypeSchema>;
}

export interface TypeEditorColumnConfig<TypeSchema extends Partial<IJsonSchema>> {
  type: TypeEditorColumnType;
  label: string;
  width?: number;
  focusable?: boolean;
  info?: () => string;
  viewRender?: Component;
  editRender?: Component;
  customDrop?: boolean;
  validateCell?: (
    rowData: TypeEditorRowData<TypeSchema>,
    extra: TypeEditorSpecialConfig<TypeSchema>
  ) =>
    | {
        level: 'error' | 'warning';
        msg?: string;
      }
    | undefined;
  shortcuts?: {
    onEnter?: (ctx: ShortcutContext<TypeSchema>) => void;
    onTab?: (ctx: ShortcutContext<TypeSchema>) => void;
    onUp?: (ctx: ShortcutContext<TypeSchema>) => void;
    onDown?: (ctx: ShortcutContext<TypeSchema>) => void;
    onLeft?: (ctx: ShortcutContext<TypeSchema>) => void;
    onRight?: (ctx: ShortcutContext<TypeSchema>) => void;
    onCopy?: (ctx: ShortcutContext<TypeSchema>) => void;
    onPaste?: (ctx: ShortcutContext<TypeSchema>) => void;
    onDelete?: (ctx: ShortcutContext<TypeSchema>) => void;
  };
}

export interface TypeEditorColumnViewConfig {
  type: TypeEditorColumnType;
  visible: boolean;
}

export interface DisableTypeInfo {
  type: string;
  reason: string;
}

export enum TypeEditorColumnType {
  Key = 'key',
  Type = 'type',
  Required = 'required',
  Description = 'description',
  Default = 'default',
  Operate = 'operate',
  Value = 'value',
  Private = 'private',
}

export interface TypeEditorExtraInfo {
  value?: unknown;
}

export type TypeEditorSchema<TypeSchema extends Partial<IJsonSchema>> = TypeSchema & {
  extra?: TypeEditorExtraInfo;
};

export interface TypeEditorSpecialConfig<TypeSchema extends Partial<IJsonSchema>> {
  defaultMode?: 'default' | 'server';
  customValidateName?: (name: string) => string;
  disableFixIndex?: boolean;
  editorVisible?: boolean | string;
  hiddenDrag?: boolean;
  useExtra?: boolean;
  customDisabledTypes?: Array<DisableTypeInfo>;
  disabledAdd?: (rowData: TypeEditorRowData<TypeSchema>) => string;
  customDefaultView?: (ctx: {
    rowData: TypeEditorRowData<TypeSchema>;
    value: unknown;
    disabled?: string;
    onChange: (value: unknown) => void;
    onSubmit: (value: unknown) => void;
  }) => VNode;
  customDefaultEditable?: (rowData: TypeEditorRowData<TypeSchema>) => true | string;
}

export type TypeEditorRowData<TypeSchema extends Partial<IJsonSchema>> = TypeSchema & {
  id: string;
  key: string;
  isRequired: boolean;
  level: number;
  self: TypeEditorSchema<TypeSchema>;
  parent?: TypeEditorSchema<TypeSchema>;
  childrenCount: number;
  deepChildrenCount: number;
  disableEditColumn?: Array<{ column: TypeEditorColumnType; reason: string }>;
  cannotDrag?: boolean;
  index: number;
  extraConfig: TypeEditorSpecialConfig<TypeSchema>;
  parentId?: string;
  path: string[];
};
