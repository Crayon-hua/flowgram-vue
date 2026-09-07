/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Component } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import { ConstantRendererProps } from '@/plugins';

export interface Strategy<Value = any> {
  hit: (schema: IJsonSchema) => boolean;
  Renderer: Component;
}

export interface PropsType extends ConstantRendererProps {
  schema: IJsonSchema;
  strategies?: Strategy[];
  fallbackRenderer?: Component;
  [key: string]: any;
}

export type ConstantInputStrategy = Strategy;
