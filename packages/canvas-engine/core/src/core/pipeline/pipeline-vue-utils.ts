/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { NOOP } from '@flowgram-vue/utils';
import {
  createApp,
  defineComponent,
  h,
  isVNode,
  nextTick,
  onMounted,
  shallowRef,
  type App,
  type Component,
  type VNode,
} from 'vue';

import type { Layer } from '../layer';
import { type PipelineRenderer } from './pipeline-renderer';

export type LayerRenderResult = Component | VNode | null | void;

export interface LayerVueAutorun {
  autorun: () => void;
  dispose: () => void;
}

export function createLayerVueAutorun(
  layer: Layer,
  originRenderer: () => LayerRenderResult,
  renderedCb: (layer: Layer) => void,
  pipelineRenderer: PipelineRenderer
): LayerVueAutorun {
  let app: App | null = null;
  let update = NOOP;

  const Root = defineComponent({
    name: `PlaygroundVueLayer_${layer.constructor.name}`,
    setup() {
      const version = shallowRef(0);
      update = () => {
        version.value += 1;
      };
      onMounted(() => {
        // 等 ready() 栈（含 contribution onReady）结束后再上报
        nextTick(() => renderedCb(layer));
      });
      return () => {
        void version.value;
        if (!pipelineRenderer.isReady) {
          return null;
        }
        try {
          const result = originRenderer();
          if (result == null) {
            return null;
          }
          if (isVNode(result)) {
            return result;
          }
          return h(result as Component);
        } catch (e) {
          console.error(`Render Layer "${layer.constructor.name}" error `, e);
          return null;
        }
      };
    },
  });

  function ensureMounted(): void {
    if (app || !layer.node) {
      return;
    }
    app = createApp(Root);
    app.mount(layer.node);
  }

  return {
    autorun: () => {
      if (!app) {
        ensureMounted();
        return;
      }
      update();
    },
    dispose: () => {
      if (app) {
        app.unmount();
        app = null;
      }
      update = NOOP;
    },
  };
}
