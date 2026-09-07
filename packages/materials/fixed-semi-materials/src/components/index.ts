/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { FlowRendererKey } from '@flowgram-vue/renderer';

import { Ellipse } from '../assets';
import Adder from './adder.vue';
import BranchAdder from './branch-adder.vue';
import Collapse from './collapse.vue';
import DragHighlightAdder from './drag-highlight-adder.vue';
import DragNode from './drag-node.vue';
import DraggingAdder from './dragging-adder.vue';
import SlotAdder from './slot-adder.vue';
import SlotCollapse from './slot-collapse.vue';
import TryCatchCollapse from './try-catch-collapse.vue';

export { default as PlaygroundTools } from './playground-tools.vue';

export const defaultFixedSemiMaterials = {
  [FlowRendererKey.ADDER]: Adder,
  [FlowRendererKey.COLLAPSE]: Collapse,
  [FlowRendererKey.TRY_CATCH_COLLAPSE]: TryCatchCollapse,
  [FlowRendererKey.BRANCH_ADDER]: BranchAdder,
  [FlowRendererKey.DRAG_NODE]: DragNode,
  [FlowRendererKey.DRAGGABLE_ADDER]: DraggingAdder,
  [FlowRendererKey.DRAG_HIGHLIGHT_ADDER]: DragHighlightAdder,
  [FlowRendererKey.DRAG_BRANCH_HIGHLIGHT_ADDER]: Ellipse,
  [FlowRendererKey.SLOT_COLLAPSE]: SlotCollapse,
  [FlowRendererKey.SLOT_ADDER]: SlotAdder,
};
