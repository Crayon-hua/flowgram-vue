/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, ref } from 'vue';
import type { Component } from 'vue';
import {
  type AdderProps,
  type FlowNodeTransitionData,
  type FlowNodeEntity,
  FlowDragService,
} from '@flowgram-vue/document';
import { useService } from '@flowgram-vue/core';

import { FlowRendererKey, type FlowRendererRegistry } from '../flow-renderer-registry';
import { getTransitionLabelHoverHeight, getTransitionLabelHoverWidth } from './utils';

interface PropsType {
  data: FlowNodeTransitionData;
  rendererRegistry: FlowRendererRegistry;
  hoverWidth?: number;
  hoverHeight?: number;
  [key: string]: unknown;
}

export const getFlowRenderKey = (
  node: FlowNodeEntity,
  { dragService }: { dragService?: FlowDragService }
) => {
  if (dragService && dragService.dragging && dragService.isDroppableNode(node)) {
    if (dragService.dropNodeId === node.id) {
      return FlowRendererKey.DRAG_HIGHLIGHT_ADDER;
    }
    return FlowRendererKey.DRAGGABLE_ADDER;
  }

  return FlowRendererKey.ADDER;
};

const Adder = defineComponent({
  name: 'Adder',
  inheritAttrs: false,
  setup(_, { attrs }) {
    const props = attrs as unknown as PropsType;
    const hoverActivated = ref(false);
    const dragService = useService<FlowDragService>(FlowDragService);

    const handleMouseEnter = () => {
      hoverActivated.value = true;
    };
    const handleMouseLeave = () => {
      hoverActivated.value = false;
    };

    return () => {
      const {
        data,
        rendererRegistry,
        hoverHeight = getTransitionLabelHoverHeight(data),
        hoverWidth = getTransitionLabelHoverWidth(data),
        ...restProps
      } = props;
      const node = data.entity;
      const flowRenderKey = getFlowRenderKey(node, { dragService });
      const adder = rendererRegistry.getRendererComponent(flowRenderKey);
      const from = node;
      const to = data.entity.document.renderTree.getOriginInfo(node).next;
      const renderTo = node.next;
      const child = h(adder.renderer as Component, {
        node,
        from,
        to,
        renderTo,
        hoverActivated: hoverActivated.value,
        setHoverActivated: (v: boolean) => {
          hoverActivated.value = v;
        },
        hoverWidth,
        hoverHeight,
        ...restProps,
      } as AdderProps);

      return h(
        'div',
        {
          class: 'flow-canvas-adder',
          'data-testid': 'sdk.flowcanvas.line.adder',
          'data-from': from.id,
          'data-to': to?.id ?? '',
          onMouseenter: handleMouseEnter,
          onMouseleave: handleMouseLeave,
          style: {
            width: `${hoverWidth}px`,
            height: `${hoverHeight}px`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          },
        },
        [child]
      );
    };
  },
});

export default Adder;
