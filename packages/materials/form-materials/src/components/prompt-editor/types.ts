/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { CSSProperties, VNode } from 'vue';
import { IFlowTemplateValue } from '@/shared';

export type PromptEditorPropsType = {
  value?: IFlowTemplateValue;
  onChange: (value?: IFlowTemplateValue) => void;
  readonly?: boolean;
  hasError?: boolean;
  placeholder?: string;
  activeLinePlaceholder?: string;
  disableMarkdownHighlight?: boolean;
  style?: CSSProperties;
  options?: Record<string, unknown>;
  children?: VNode;
};
