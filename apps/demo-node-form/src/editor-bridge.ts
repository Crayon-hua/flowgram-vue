/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import * as FreeLayoutEditor from '@flowgram.ai/free-layout-editor';

const mod = FreeLayoutEditor as Record<string, any>;

export const isFreeLayoutEditorReady = typeof mod.FreeLayoutEditorProvider === 'function';
export const FreeLayoutEditorProvider = mod.FreeLayoutEditorProvider;
export const EditorRenderer = mod.EditorRenderer;
export const WorkflowNodeRenderer = mod.WorkflowNodeRenderer;
export const useNodeRender = mod.useNodeRender;
export const ValidateTrigger = mod.ValidateTrigger ?? { onChange: 'onChange' };
