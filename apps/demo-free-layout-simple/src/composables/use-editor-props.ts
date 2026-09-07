/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { Fragment, h } from 'vue';

import { Field } from '@flowgram-vue/form';
import type { FieldRenderProps } from '@flowgram-vue/form';
import { createContainerNodePlugin } from '@flowgram-vue/free-container-plugin';
import { createFreeSnapPlugin } from '@flowgram-vue/free-snap-plugin';
import { createMinimapPlugin } from '@flowgram-vue/minimap-plugin';

import { initialData } from '../initial-data';
import { nodeRegistries } from '../nodes';
import DefaultNode from '../components/default-node.vue';

export function useEditorProps() {
  return {
    background: true,
    readonly: false,
    initialData,
    nodeRegistries,
    fromNodeJSON(_node: unknown, json: unknown) {
      return json;
    },
    toNodeJSON(_node: unknown, json: unknown) {
      return json;
    },
    getNodeDefaultRegistry(type: string) {
      return {
        type,
        meta: {
          defaultExpanded: true,
        },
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
    onContentChange(ctx: { document: { toJSON: () => unknown } }, event: unknown) {
      console.log('Auto Save: ', event, ctx.document.toJSON());
    },
    canDeleteLine(_ctx: unknown, line: { from?: { flowNodeType?: string }; to?: { flowNodeType?: string } }) {
      if (line.from?.flowNodeType === 'batch' && line.to?.flowNodeType === 'batch_function') {
        return false;
      }
      return true;
    },
    isHideArrowLine(_ctx: unknown, line: { from?: { flowNodeType?: string }; to?: { flowNodeType?: string } }) {
      if (line.from?.flowNodeType === 'batch' && line.to?.flowNodeType === 'batch_function') {
        return true;
      }
      return false;
    },
    nodeEngine: {
      enable: true,
    },
    history: {
      enable: true,
      enableChangeNode: true,
    },
    onInit: (_ctx: unknown) => {},
    onAllLayersRendered(ctx: { document: { fitView: (v: boolean) => void } }) {
      ctx.document.fitView(false);
    },
    onDispose() {
      console.log('---- Playground Dispose ----');
    },
    plugins: () => [
      createMinimapPlugin({
        disableLayer: true,
        canvasStyle: {
          canvasWidth: 182,
          canvasHeight: 102,
          canvasPadding: 50,
          canvasBackground: 'rgba(245, 245, 245, 1)',
          canvasBorderRadius: 10,
          viewportBackground: 'rgba(235, 235, 235, 1)',
          viewportBorderRadius: 4,
          viewportBorderColor: 'rgba(201, 201, 201, 1)',
          viewportBorderWidth: 1,
          viewportBorderDashLength: 2,
          nodeColor: 'rgba(255, 255, 255, 1)',
          nodeBorderRadius: 2,
          nodeBorderWidth: 0.145,
          nodeBorderColor: 'rgba(6, 7, 9, 0.10)',
          overlayColor: 'rgba(255, 255, 255, 0)',
        },
      }),
      createFreeSnapPlugin({
        edgeColor: '#00B2B2',
        alignColor: '#00B2B2',
        edgeLineWidth: 1,
        alignLineWidth: 1,
        alignCrossWidth: 8,
      }),
      createContainerNodePlugin({}),
    ],
  };
}
