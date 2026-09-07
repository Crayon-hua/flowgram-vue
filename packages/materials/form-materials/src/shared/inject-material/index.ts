/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type Component } from 'vue';
import { FlowRendererComponentType, FlowRendererRegistry } from '@flowgram-vue/renderer';
import { usePlaygroundContainer } from '@flowgram-vue/core';

type WithRenderKey<T> = T & { renderKey?: string };

/**
 * Wraps a Vue material so consumers can replace it via FlowRendererRegistry.
 */
export function createInjectMaterial<Props>(
  Component: WithRenderKey<Component>,
  params?: {
    renderKey?: string;
  }
): WithRenderKey<Component> {
  const renderKey =
    params?.renderKey || Component.renderKey || (Component as { name?: string }).name || '';

  const InjectComponent = defineComponent({
    name: `Inject${(Component as { name?: string }).name || 'Material'}`,
    inheritAttrs: false,
    setup(_props, { attrs, slots }) {
      const container = usePlaygroundContainer();

      return () => {
        if (!container?.isBound?.(FlowRendererRegistry)) {
          return h(Component, attrs, slots);
        }

        const rendererRegistry = container.get(FlowRendererRegistry);
        const renderer = rendererRegistry.tryToGetRendererComponent(renderKey);

        if (renderer?.type !== FlowRendererComponentType.VUE) {
          return h(Component, attrs, slots);
        }

        return h(renderer.renderer as Component, attrs, slots);
      };
    },
  }) as WithRenderKey<Component>;

  InjectComponent.renderKey = renderKey;

  return InjectComponent;
}
