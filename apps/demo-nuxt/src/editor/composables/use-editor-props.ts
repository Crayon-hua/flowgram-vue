/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { createMinimapPlugin } from '@flowgram.ai/minimap-plugin';
import { createFreeSnapPlugin } from '@flowgram.ai/free-snap-plugin';
import { createContainerNodePlugin } from '@flowgram.ai/free-container-plugin';

import { initialData } from '../data/initial-data';
import { nodeRegistries } from '../data/node-registries';

export function useEditorProps() {
  return {
    background: true,
    readonly: false,
    initialData,
    nodeRegistries,
    nodeEngine: { enable: true },
    history: { enable: true, enableChangeNode: true },
    onAllLayersRendered(ctx: { document: { fitView: (v: boolean) => void } }) {
      ctx.document.fitView(false);
    },
    plugins: () => [
      createMinimapPlugin({ disableLayer: true }),
      createFreeSnapPlugin({}),
      createContainerNodePlugin({}),
    ],
  };
}
