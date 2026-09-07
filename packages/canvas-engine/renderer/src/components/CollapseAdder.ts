/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, ref } from 'vue';
import {
  type CollapseAdderProps,
  FlowNodeRenderData,
  type FlowNodeTransitionData,
} from '@flowgram-vue/document';

import { type FlowRendererRegistry } from '../flow-renderer-registry';
import Collapse from './Collapse';
import Adder from './Adder';

interface PropsType extends Partial<CollapseAdderProps> {
  data: FlowNodeTransitionData;
  rendererRegistry: FlowRendererRegistry;
  [key: string]: unknown;
}

const CollapseAdder = defineComponent({
  name: 'CollapseAdder',
  inheritAttrs: false,
  setup(_, { attrs }) {
    const hoverActivated = ref(false);
    const handleMouseEnter = () => {
      hoverActivated.value = true;
    };
    const handleMouseLeave = () => {
      hoverActivated.value = false;
    };

    return () => {
      const props = attrs as unknown as PropsType;
      const { data, activateNode } = props;
      const activateData = activateNode?.getData(FlowNodeRenderData);
      const isVertical = activateNode?.isVertical;
      const activated = activateData?.hovered || hoverActivated.value;

      if (isVertical) {
        return h(
          'div',
          {
            class: 'flow-canvas-collapse-adder',
            onMouseenter: handleMouseEnter,
            onMouseleave: handleMouseLeave,
          },
          [
            activated || data.collapsed
              ? h(Collapse, {
                  ...props,
                  forceVisible: true,
                  wrapperStyle: { alignItems: 'flex-end' },
                  hoverHeight: 20,
                })
              : null,
            !data.collapsed
              ? h(Adder, { ...props, hoverHeight: activated ? 20 : 40, hoverActivated: activated })
              : null,
          ]
        );
      }

      return h(
        'div',
        {
          class: 'flow-canvas-collapse-adder',
          onMouseenter: handleMouseEnter,
          onMouseleave: handleMouseLeave,
          style: {
            display: data.collapsed ? 'block' : 'flex',
          },
        },
        [
          activated || data.collapsed
            ? h(Collapse, {
                ...props,
                forceVisible: true,
                wrapperStyle: { justifyContent: 'flex-end' },
                hoverWidth: 20,
              })
            : null,
          !data.collapsed
            ? h(Adder, { ...props, hoverWidth: activated ? 20 : 40, hoverActivated: activated })
            : null,
        ]
      );
    };
  },
});

export default CollapseAdder;
