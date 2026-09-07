/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { createMinimapPlugin } from '@flowgram-vue/minimap-plugin';
import { defaultFixedSemiMaterials } from '@flowgram-vue/fixed-semi-materials';

import { nodeRegistries } from '../nodes';
import { FlowRendererKey } from '../editor-bridge';

export function useEditorProps() {
  return {
    plugins: () => [
      createMinimapPlugin({
        disableLayer: true,
        enableDisplayAllNodes: true,
        canvasStyle: { canvasWidth: 200, canvasHeight: 100, canvasPadding: 50 },
      }),
    ],
    nodeRegistries,
    initialData: { nodes: [] },
    materials: {
      components: {
        ...defaultFixedSemiMaterials,
        [FlowRendererKey.DRAG_NODE]: () => null,
        [FlowRendererKey.BRANCH_ADDER]: () => null,
        [FlowRendererKey.ADDER]: () => null,
      },
    },
    history: { enable: true, enableChangeNode: true },
  };
}
