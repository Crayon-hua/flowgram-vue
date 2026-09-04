/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { CSSProperties, VNode } from 'vue';

export type Area = 'right' | 'bottom' | 'docked-right' | 'docked-bottom';

export interface PanelConfig {
  /** max panel */
  max: number;
}

export interface PanelFactory<T extends any> {
  key: string;
  defaultSize: number;
  fullscreen?: boolean;
  maxSize?: number;
  minSize?: number;
  style?: CSSProperties;
  /** Allows multiple panels with the same key to be rendered simultaneously  */
  allowDuplicates?: boolean;
  resize?: boolean;
  keepDOM?: boolean;
  render: (props: T) => VNode | null;
}

export interface PanelEntityConfig<T extends any = any> {
  defaultSize?: number;
  fullscreen?: boolean;
  style?: CSSProperties;
  props?: T;
}
