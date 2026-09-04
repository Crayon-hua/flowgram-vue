/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 *
 * Namespace import so a Wave 0 editor stub (`export {}`) does not crash Vite.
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
export const useStartDragNode = mod.useStartDragNode;
export const usePlayground = mod.usePlayground;
export const useRefresh = mod.useRefresh;
export const FlowRendererKey = mod.FlowRendererKey ?? {
  ADDER: 'adder',
  BRANCH_ADDER: 'branchAdder',
  SLOT_ADDER: 'slotAdder',
};
export const FlowTextKey = mod.FlowTextKey ?? {
  LOOP_END_TEXT: 'loopEnd',
  LOOP_TRAVERSE_TEXT: 'looping',
};
export const FlowDocument = mod.FlowDocument;
export const FlowOperationService = mod.FlowOperationService;
export const FlowNodeRenderData = mod.FlowNodeRenderData;
export const FlowLayoutDefault = mod.FlowLayoutDefault;
