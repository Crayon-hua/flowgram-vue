/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import * as FixedLayoutEditor from '@flowgram.ai/fixed-layout-editor';

const mod = FixedLayoutEditor as Record<string, any>;

export const isFixedLayoutEditorReady = typeof mod.FixedLayoutEditorProvider === 'function';
export const FixedLayoutEditorProvider = mod.FixedLayoutEditorProvider;
export const EditorRenderer = mod.EditorRenderer;
export const useClientContext = mod.useClientContext;
export const useService = mod.useService;
export const usePlaygroundTools = mod.usePlaygroundTools;
export const useNodeRender = mod.useNodeRender;
export const FlowRendererKey = mod.FlowRendererKey ?? {
  ADDER: 'adder',
  BRANCH_ADDER: 'branchAdder',
  DRAG_NODE: 'dragNode',
};
