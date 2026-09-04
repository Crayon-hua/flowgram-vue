/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 *
 * Namespace import so a Wave 0 editor stub (`export {}`) does not crash Vite.
 * Named symbols exist after wt-editors lands.
 */
import * as FreeLayoutEditor from '@flowgram.ai/free-layout-editor';

const mod = FreeLayoutEditor as Record<string, any>;

export const isFreeLayoutEditorReady = typeof mod.FreeLayoutEditorProvider === 'function';

export const FreeLayoutEditorProvider = mod.FreeLayoutEditorProvider;
export const EditorRenderer = mod.EditorRenderer;
export const WorkflowNodeRenderer = mod.WorkflowNodeRenderer;
export const useClientContext = mod.useClientContext;
export const useService = mod.useService;
export const usePlaygroundTools = mod.usePlaygroundTools;
export const useNodeRender = mod.useNodeRender;
export const WorkflowDragService = mod.WorkflowDragService;
export const WorkflowDocument = mod.WorkflowDocument;
export const LineType = mod.LineType ?? { BEZIER: 'bezier', LINE_CHART: 'line_chart' };
