/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { VNode } from 'vue';

import { FieldArrayRenderProps, FieldName, FieldOptions, FieldRenderProps } from '../types/field';
import { FormControl, FormOptions, FormRenderProps } from '../types/form';

export type FormProps<TValues> = FormOptions & {
  /**
   * Vue default slot or child render prop
   */
  children?: ((props: FormRenderProps<TValues>) => VNode) | VNode;
  /**
   * If this prop is set to true, Form instance will be kept even though <Form /> is destroyed.
   * This means you can still use some form's api such as Form.validate and Form.setValueIn to handle pure data logic.
   * @default false
   */
  keepModelOnUnMount?: boolean;
  /**
   * provide form instance from outside. if control is given Form will use the form instance in the control instead of creating one.
   */
  control?: FormControl<TValues>;
};

export type FieldProps<TValue> = FieldOptions<TValue> & {
  /**
   * A Vue VNode or a render prop
   */
  children?: ((props: FieldRenderProps<TValue>) => VNode) | VNode;
  /**
   * Dependencies of the current field. If a field name is given in deps, current field will re-render if the given field name data is updated
   */
  deps?: FieldName[];
};

export type FieldArrayProps<TValue> = {
  name: FieldName;
  defaultValue?: TValue[];
  render?: (props: FieldArrayRenderProps<TValue>) => VNode;
  children?: ((props: FieldArrayRenderProps<TValue>) => VNode) | VNode;
  deps?: FieldName[];
};
