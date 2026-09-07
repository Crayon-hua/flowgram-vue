/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { Fragment, h } from 'vue';

import { Field } from '@flowgram-vue/form';
import type { FieldRenderProps } from '@flowgram-vue/form';
import { createMinimapPlugin } from '@flowgram-vue/minimap-plugin';
import { createFreeSnapPlugin } from '@flowgram-vue/free-snap-plugin';
import { createContainerNodePlugin } from '@flowgram-vue/free-container-plugin';

import { initialData } from '../data/initial-data';
import { nodeRegistries } from '../data/node-registries';
import DefaultNode from '../default-node.vue';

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
