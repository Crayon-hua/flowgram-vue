/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, ref } from 'vue';
import type { Component, CSSProperties } from 'vue';
import {
  type CollapseProps,
  FlowNodeRenderData,
  type FlowNodeTransitionData,
} from '@flowgram-vue/document';

import { FlowRendererKey, type FlowRendererRegistry } from '../flow-renderer-registry';
import { getTransitionLabelHoverHeight, getTransitionLabelHoverWidth } from './utils';

interface PropsType extends Partial<CollapseProps> {
  data: FlowNodeTransitionData;
  rendererRegistry: FlowRendererRegistry;
  hoverHeight?: number;
  hoverWidth?: number;
  wrapperStyle?: CSSProperties;
  [key: string]: unknown;
}

const Collapse = defineComponent({
  name: 'Collapse',
  inheritAttrs: false,
  setup(_, { attrs }) {
    const hoverActivated = ref(false);

    return () => {
      const props = attrs as unknown as PropsType;
      const {
        data,
        rendererRegistry,
        forceVisible,
        hoverHeight = getTransitionLabelHoverHeight(data),
        hoverWidth = getTransitionLabelHoverWidth(data),
        wrapperStyle,
        ...restProps
      } = props;
      const { activateNode } = restProps;
      const activateData = activateNode?.getData(FlowNodeRenderData);

      const handleMouseEnter = () => {
        hoverActivated.value = true;
        activateData?.toggleMouseEnter();
      };
      const handleMouseLeave = () => {
        hoverActivated.value = false;
        activateData?.toggleMouseLeave();
      };

      const collapseOpener = rendererRegistry.getRendererComponent(FlowRendererKey.COLLAPSE);
      const node = data.entity;
      const child = h(collapseOpener.renderer as Component, {
        node,
        collapseNode: node,
        ...restProps,
        hoverActivated: hoverActivated.value,
      } as CollapseProps);
      const isChildVisible =
        data.collapsed || activateData?.hovered || hoverActivated.value || forceVisible;

      return h(
        'div',
        {
          class: 'flow-canvas-collapse',
          onMouseenter: handleMouseEnter,
          onMouseleave: handleMouseLeave,
          style: {
            width: `${hoverWidth}px`,
            height: `${hoverHeight}px`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            ...wrapperStyle,
          },
        },
        [isChildVisible ? child : null]
      );
    };
  },
});

export default Collapse;
