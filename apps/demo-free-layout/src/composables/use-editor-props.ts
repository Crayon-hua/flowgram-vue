/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { Fragment, h } from 'vue';

import { Field } from '@flowgram.ai/form';
import type { FieldRenderProps } from '@flowgram.ai/form';
import { createMinimapPlugin } from '@flowgram.ai/minimap-plugin';
import { createFreeSnapPlugin } from '@flowgram.ai/free-snap-plugin';
import { createContainerNodePlugin } from '@flowgram.ai/free-container-plugin';

import { initialData } from '../initial-data';
import DefaultNode from '../components/default-node.vue';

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
    getNodeDefaultRegistry(type: string) {
      return {
        type,
        meta: { defaultExpanded: true },
        formMeta: {
          render: () =>
            h(Fragment, [
              h(Field, { name: 'title' }, {
                default: ({ field }: FieldRenderProps<string>) =>
                  h('div', { class: 'demo-free-node-title' }, field.value),
              }),
              h('div', { class: 'demo-free-node-content' }, [
                h(Field, { name: 'content' }, { default: () => h('input') }),
              ]),
            ]),
        },
      };
    },
    materials: {
      renderDefaultNode: DefaultNode,
    },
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
