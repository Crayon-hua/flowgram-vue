/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Component } from 'vue';

import { WorkflowNodeEntity, WorkflowNodeJSON } from '@flowgram-vue/free-layout-core';

export interface WorkflowGroupPluginOptions {
  groupNodeRender: Component;
  disableGroupShortcuts?: boolean;
  /** @deprecated */
  disableGroupNodeRegister?: boolean;
  /** @deprecated use groupNodeRegistry.onAdd instead */
  initGroupJSON?: (json: WorkflowNodeJSON, nodes: WorkflowNodeEntity[]) => WorkflowNodeJSON;
}

export const WorkflowGroupPluginOptions = Symbol('WorkflowGroupPluginOptions');
