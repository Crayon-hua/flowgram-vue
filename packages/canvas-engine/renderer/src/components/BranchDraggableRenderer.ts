/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';
import type { Component } from 'vue';
import {
  type AdderProps,
  type FlowNodeTransitionData,
  type LABEL_SIDE_TYPE,
  FlowDragService,
} from '@flowgram-vue/document';
import { FlowNodeEntity } from '@flowgram-vue/document';
import { useService } from '@flowgram-vue/core';

import { FlowRendererKey, type FlowRendererRegistry } from '../flow-renderer-registry';

interface PropsType {
  data: FlowNodeTransitionData;
  rendererRegistry: FlowRendererRegistry;
  hoverHeight?: number;
  side?: LABEL_SIDE_TYPE;
  [key: string]: unknown;
}

const getFlowRenderKey = (
  node: FlowNodeEntity,
  { dragService, side }: { dragService: FlowDragService; side?: LABEL_SIDE_TYPE }
) => {
  if (
    dragService.isDragBranch &&
    side &&
    dragService.labelSide === side &&
    dragService.isDroppableBranch(node, side)
  ) {
    if (dragService.dropNodeId === node.id) {
      return FlowRendererKey.DRAG_BRANCH_HIGHLIGHT_ADDER;
    }
    return FlowRendererKey.DRAGGABLE_ADDER;
  }

  return '';
};

const BranchDraggableRenderer = defineComponent({
  name: 'BranchDraggableRenderer',
  inheritAttrs: false,
  setup(_, { attrs }) {
    const dragService = useService<FlowDragService>(FlowDragService);

    return () => {
      const props = attrs as unknown as PropsType;
      const { data, rendererRegistry, side, ...restProps } = props;
      const node = data.entity;
      const flowRenderKey = getFlowRenderKey(node, { side, dragService });
      if (!flowRenderKey) {
        return null;
      }
      const adder = rendererRegistry.getRendererComponent(flowRenderKey);
      const from = node;
      const to = data.entity.document.renderTree.getOriginInfo(node).next;
      const renderTo = node.next;
      const child = h(adder.renderer as Component, {
        node,
        from,
        to,
        renderTo,
        ...restProps,
      } as AdderProps);

      return h('div', { class: 'flow-canvas-branch-draggable-adder' }, [child]);
    };
  },
});

export default BranchDraggableRenderer;
