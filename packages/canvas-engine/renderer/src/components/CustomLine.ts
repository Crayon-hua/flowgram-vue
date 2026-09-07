/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';
import type { Component } from 'vue';
import type { FlowTransitionLine } from '@flowgram-vue/document';

import { type FlowRendererRegistry } from '../flow-renderer-registry';

interface PropsType extends FlowTransitionLine {
  rendererRegistry: FlowRendererRegistry;
}

const CustomLine = defineComponent({
  name: 'CustomLine',
  inheritAttrs: false,
  setup(_, { attrs }) {
    return () => {
      const props = attrs as unknown as PropsType;
      const { renderKey, rendererRegistry, ...line } = props;
      if (!renderKey) {
        return null;
      }
      const renderer = rendererRegistry.getRendererComponent(renderKey);
      if (!renderer) {
        return null;
      }
      return h(renderer.renderer as Component, { lineId: props.lineId, ...line });
    };
  },
});

export default CustomLine;
