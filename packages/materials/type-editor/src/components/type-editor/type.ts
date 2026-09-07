/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Component } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import {
  type TypeEditorSpecialConfig,
  type TypeEditorColumnViewConfig,
  type TypeEditorRowData,
  type TypeChangeContext,
  type TypeEditorColumnType,
  type TypeEditorSchema,
  TypeEditorColumnConfig,
} from '../../types';
import { TypeEditorOperationService, type TypeEditorService } from '../../services';
import { TypeRegistryCreatorsAdapter } from '../../contexts';

export type TypeEditorMode = 'type-definition' | 'declare-assign';

export interface DeclareAssignValueType<TypeSchema extends Partial<IJsonSchema>> {
  data: unknown;
  definition: {
    schema: TypeSchema;
  };
}

export type TypeEditorValue<
  Mode extends TypeEditorMode,
  TypeSchema extends Partial<IJsonSchema>
> = Mode extends 'type-definition'
  ? TypeEditorSchema<TypeSchema>
  : DeclareAssignValueType<TypeSchema>;

export enum ToolbarKey {
  Import = 'Import',
  UndoRedo = 'UndoRedo',
}

export type ToolbarConfig = {
  type: ToolbarKey;
  disabled?: string;
  customInputRender?: Component<{
    value: string;
    onChange: (newVal: string) => void;
  }>;
};

export interface TypeEditorProp<
  Mode extends TypeEditorMode,
  TypeSchema extends Partial<IJsonSchema>
> {
  toolbarConfig?: (ToolbarKey | ToolbarConfig)[];
  mode: Mode;
  readonly?: boolean;
  tableClassName?: string;
  extraConfig?: TypeEditorSpecialConfig<TypeSchema>;
  rootLevel?: number;
  getRootSchema?: (schema: TypeSchema) => TypeSchema;
  typeRegistryCreators?: TypeRegistryCreatorsAdapter<IJsonSchema>[];
  viewConfigs: (TypeEditorColumnViewConfig & {
    config?: Partial<Omit<TypeEditorColumnConfig<TypeSchema>, 'type'>>;
  })[];
  onEditRowDataSource?: (data: TypeEditorRowData<TypeSchema>[]) => TypeEditorRowData<TypeSchema>[];
  forceUpdate?: boolean;
  onError?: (msg?: string[]) => void;
  value?: TypeEditorValue<Mode, TypeSchema>;
  onChange?: (newValue: TypeEditorValue<Mode, TypeSchema>) => void;
  onPaste?: (typeSchema?: TypeSchema) => TypeSchema | undefined;
  onInit?: (editor: { current?: TypeEditorRef<Mode, TypeSchema> }) => void;
  onFieldChange?: (ctx: TypeChangeContext) => void;
  onCustomSetValue?: (
    newValue: TypeEditorValue<Mode, TypeSchema>
  ) => TypeEditorValue<Mode, TypeSchema>;
  customEmptyNode?: Component;
  disableEditColumn?: Array<{ column: TypeEditorColumnType; reason: string }>;
}

/** Vue SFC defineProps-friendly surface (no conditional types). */
export interface TypeEditorVueProps {
  mode: TypeEditorMode;
  readonly?: boolean;
  tableClassName?: string;
  extraConfig?: TypeEditorSpecialConfig<IJsonSchema>;
  rootLevel?: number;
  getRootSchema?: (schema: IJsonSchema) => IJsonSchema;
  typeRegistryCreators?: TypeRegistryCreatorsAdapter<IJsonSchema>[];
  viewConfigs: Array<{
    type: TypeEditorColumnType;
    visible: boolean;
    config?: Record<string, unknown>;
  }>;
  onEditRowDataSource?: (
    data: TypeEditorRowData<IJsonSchema>[]
  ) => TypeEditorRowData<IJsonSchema>[];
  forceUpdate?: boolean;
  onError?: (msg?: string[]) => void;
  value?: IJsonSchema | DeclareAssignValueType<IJsonSchema>;
  onChange?: (newValue: IJsonSchema | DeclareAssignValueType<IJsonSchema>) => void;
  onPaste?: (typeSchema?: IJsonSchema) => IJsonSchema | undefined;
  onInit?: (editor: { current?: TypeEditorRef<TypeEditorMode, IJsonSchema> }) => void;
  onFieldChange?: (ctx: TypeChangeContext) => void;
  onCustomSetValue?: (
    newValue: IJsonSchema | DeclareAssignValueType<IJsonSchema>
  ) => IJsonSchema | DeclareAssignValueType<IJsonSchema>;
  customEmptyNode?: Component;
  disableEditColumn?: Array<{ column: TypeEditorColumnType; reason: string }>;
  toolbarConfig?: (ToolbarKey | ToolbarConfig)[];
}

export interface TypeEditorRef<
  Mode extends TypeEditorMode,
  TypeSchema extends Partial<IJsonSchema>
> {
  setValue: (newVal: TypeEditorValue<Mode, TypeSchema>) => void;
  getValue: () => TypeEditorValue<Mode, TypeSchema> | undefined;
  undo: () => void;
  redo: () => void;
  getService: () => TypeEditorService<TypeSchema> | undefined;
  getOperator: () => TypeEditorOperationService<TypeSchema> | undefined;
  getContainer: () => HTMLDivElement | undefined;
}

export interface ModeValueConfig<
  Mode extends TypeEditorMode,
  TypeSchema extends Partial<IJsonSchema>
> {
  mode: Mode;
  convertValueToSchema: (val: TypeEditorValue<Mode, TypeSchema>) => TypeSchema;
  convertSchemaToValue: (val: TypeSchema) => TypeEditorValue<Mode, TypeSchema>;
  commonValueToSubmitValue: (
    val: Record<string, unknown> | undefined
  ) => TypeEditorValue<Mode, TypeSchema>;
  toolConfig: {
    createByData: {
      viewConfig: TypeEditorColumnViewConfig[];
      genDefaultValue: () => TypeEditorValue<Mode, TypeSchema>;
    };
  };
}
