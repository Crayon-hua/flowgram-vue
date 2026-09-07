/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { Fragment, h } from 'vue';

import { Field } from '@flowgram-vue/form';
import type { FieldRenderProps } from '@flowgram-vue/form';
import { createMinimapPlugin } from '@flowgram-vue/minimap-plugin';
import { createFreeSnapPlugin } from '@flowgram-vue/free-snap-plugin';

import { DEFAULT_DEMO_REGISTRY } from '../node-registries';
import { DEFAULT_INITIAL_DATA } from '../initial-data';
import DefaultNode from '../components/default-node.vue';

export function useEditorProps(opts?: { registries?: unknown[]; initialData?: unknown }) {
  const registries = opts?.registries ?? [DEFAULT_DEMO_REGISTRY];
  const initialData = opts?.initialData ?? DEFAULT_INITIAL_DATA;
  return {
    background: true,
    readonly: false,
    initialData,
    nodeRegistries: registries,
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
      createFreeSnapPlugin({
        edgeColor: '#00B2B2',
        alignColor: '#00B2B2',
        edgeLineWidth: 1,
        alignLineWidth: 1,
        alignCrossWidth: 8,
      }),
    ],
  };
}
