/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { IJsonSchema } from '@flowgram-vue/json-schema';
import type { CSSProperties } from 'vue';

import { IFlowValue } from '@/shared';
import { ConstantInputStrategy } from '@/components/constant-input';

export interface PropsType {
  value?: Record<string, IFlowValue | undefined>;
  onChange: (value?: Record<string, IFlowValue | undefined>) => void;
  readonly?: boolean;
  hasError?: boolean;
  schema?: IJsonSchema;
  style?: CSSProperties;
  constantProps?: {
    strategies?: ConstantInputStrategy[];
    [key: string]: any;
  };
}
