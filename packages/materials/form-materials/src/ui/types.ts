/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { CSSProperties, VNode } from 'vue';

export interface FgTreeNode {
  key: string;
  label: string;
  value?: string;
  keyPath?: string[];
  icon?: VNode | string;
  children?: FgTreeNode[];
  disabled?: boolean;
  rootMeta?: {
    icon?: VNode | string;
    title?: string;
    disabled?: boolean;
  };
  isRoot?: boolean;
}

export interface FgSelectOption {
  label: string | VNode;
  value: string | number;
  disabled?: boolean;
}

export interface FgCascaderOption {
  label: string | VNode;
  value: string;
  children?: FgCascaderOption[];
}

export type FgStyle = CSSProperties;
