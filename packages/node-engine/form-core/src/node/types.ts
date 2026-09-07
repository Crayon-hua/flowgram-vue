/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Component } from 'vue';

import { FlowNodeEntity } from '@flowgram-vue/document';

import type { NodeFormContext } from '../form/types/form-meta.types';

/**
 * @deprecated
 * use `NodeFormContext` instead
 */
export type NodeContext = NodeFormContext;

export type Render<T = any> = (props: T) => any;

export type NodePluginRender = Render<NodeFormContext>;

export type NodePlaceholderRender = Render<NodeFormContext>;

export interface NodeRenderProps {
  node: FlowNodeEntity;
}

export type NodeRenderHoc = (
  Component: Component<NodeRenderProps> | (() => any)
) => Component<NodeRenderProps> | (() => any);
