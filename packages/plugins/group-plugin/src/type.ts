/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Component, CSSProperties } from 'vue';

import type { FlowNodeEntity } from '@flowgram-vue/document';
import type { FlowGroupController } from '@flowgram-vue/document';
import type { LayerOptions, PluginContext } from '@flowgram-vue/core';

import type { GroupPluginRegister } from './constant';

export type IGroupBox = Component<{
  groupNode: FlowNodeEntity;
  backgroundStyle?: (groupController: FlowGroupController) => CSSProperties;
}>;

export type IGroupRender = Component<{
  groupNode: FlowNodeEntity;
  GroupNode: IGroupNode;
  GroupBoxHeader: IGroupBoxHeader;
}>;

export type IGroupNode = Component<{
  groupNode: FlowNodeEntity;
  groupController: FlowGroupController;
}>;

export type IGroupBoxHeader = Component<{
  groupNode: FlowNodeEntity;
  groupController: FlowGroupController;
}>;

export interface GroupsLayerOptions extends LayerOptions {
  groupBoxStyle?: (groupController: FlowGroupController) => CSSProperties;
}

export type IGroupPluginRegister = (ctx: PluginContext, opts: CreateGroupPluginOptions) => void;

export type CreateGroupPluginOptions = GroupsLayerOptions & {
  components?: {
    GroupNode: IGroupNode;
    GroupBoxHeader: IGroupBoxHeader;
  };
  registers?: {
    [key in GroupPluginRegister]?: IGroupPluginRegister | boolean;
  };
};
