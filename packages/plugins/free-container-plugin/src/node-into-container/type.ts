/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { WorkflowNodeEntity } from '@flowgram-vue/free-layout-core';
import type { FlowNodeTransformData } from '@flowgram-vue/document';

import type { NodeIntoContainerType } from './constant';

export interface NodeIntoContainerState {
  isDraggingNode: boolean;
  isSkipEvent: boolean;
  transforms?: FlowNodeTransformData[];
  dragNode?: WorkflowNodeEntity;
  dropNode?: WorkflowNodeEntity;
  sourceParent?: WorkflowNodeEntity;
}

export interface NodeIntoContainerEvent {
  type: NodeIntoContainerType;
  node: WorkflowNodeEntity;
  sourceContainer?: WorkflowNodeEntity;
  targetContainer: WorkflowNodeEntity;
}

export interface WorkflowContainerPluginOptions {
  disableNodeIntoContainer?: boolean;
}
