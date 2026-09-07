/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { Fragment, h } from 'vue';

import { Field } from '@flowgram-vue/form';
import type { FieldRenderProps } from '@flowgram-vue/form';
import { createMinimapPlugin } from '@flowgram-vue/minimap-plugin';
import { defaultFixedSemiMaterials } from '@flowgram-vue/fixed-semi-materials';

import { initialData } from '../initial-data';
import { nodeRegistries } from '../node-registries';
import BaseNode from '../components/base-node.vue';
import BranchAdder from '../components/branch-adder.vue';
import NodeAdder from '../components/node-adder.vue';
import SlotAdder from '../components/slot-adder.vue';
import { FlowRendererKey, FlowTextKey } from '../editor-bridge';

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
                  h('div', { class: 'demo-fixed-node-title' }, field.value),
              }),
              h('div', { class: 'demo-fixed-node-content' }, [
                h(Field, { name: 'content' }, { default: () => h('input') }),
              ]),
            ]),
        },
      };
    },
    materials: {
      components: {
        ...defaultFixedSemiMaterials,
        [FlowRendererKey.ADDER]: NodeAdder,
        [FlowRendererKey.BRANCH_ADDER]: BranchAdder,
        [FlowRendererKey.SLOT_ADDER]: SlotAdder,
      },
      renderDefaultNode: BaseNode,
      renderTexts: {
        [FlowTextKey.LOOP_END_TEXT]: 'loop end',
        [FlowTextKey.LOOP_TRAVERSE_TEXT]: 'looping',
      },
    },
    dragdrop: {
      canDrop: () => true,
    },
    nodeEngine: { enable: true },
    history: { enable: true, enableChangeNode: true },
    onAllLayersRendered(ctx: { playground: { config: { fitView: (b: unknown) => void } }; document: { root: { bounds: { pad: (n: number) => unknown } } } }) {
      setTimeout(() => {
        ctx.playground.config.fitView(ctx.document.root.bounds.pad(30));
      }, 10);
    },
    plugins: () => [
      createMinimapPlugin({
        disableLayer: true,
        enableDisplayAllNodes: true,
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
    ],
  };
}
