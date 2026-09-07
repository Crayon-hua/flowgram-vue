/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { createMinimapPlugin } from '@flowgram-vue/minimap-plugin';
import { defaultFixedSemiMaterials } from '@flowgram-vue/fixed-semi-materials';

import { initialData } from '../initial-data';

export function useEditorProps() {
  return {
    background: true,
    readonly: false,
    initialData,
    nodeRegistries: [],
    materials: {
      components: {
        ...defaultFixedSemiMaterials,
      },
    },
    nodeEngine: { enable: true },
    history: { enable: true, enableChangeNode: true },
    plugins: () => [createMinimapPlugin({ disableLayer: true, enableDisplayAllNodes: true })],
  };
}
