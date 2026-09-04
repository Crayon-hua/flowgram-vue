/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { createMinimapPlugin } from '@flowgram.ai/minimap-plugin';
import { createFreeSnapPlugin } from '@flowgram.ai/free-snap-plugin';
import { createContainerNodePlugin } from '@flowgram.ai/free-container-plugin';

import { initialData } from '../initial-data';

/**
 * Full node registries live under src/nodes. The editor package is still a Wave 0
 * stub, so the running demo only needs a minimal registry list that does not
 * pull leftover editor named-exports.
 */
const nodeRegistries = [
  {
    type: 'start',
    meta: { isStart: true, deleteDisable: true, defaultPorts: [{ type: 'output' }] },
  },
  {
    type: 'end',
    meta: { deleteDisable: true, defaultPorts: [{ type: 'input' }] },
  },
  {
    type: 'custom',
    meta: { defaultPorts: [{ type: 'input' }, { type: 'output' }] },
  },
];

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
