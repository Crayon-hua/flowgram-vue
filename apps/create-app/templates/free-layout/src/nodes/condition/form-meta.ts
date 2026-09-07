/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { Fragment, h } from 'vue';

import { Field } from '@flowgram-vue/form';
import type { FieldRenderProps } from '@flowgram-vue/form';
import { DataEvent } from '@flowgram-vue/node';

const CONDITION_ITEM_HEIGHT = 35;

export const formMeta = {
  formatOnInit: (value: Record<string, unknown>) => ({
    portKeys: ['if', 'else'],
    ...value,
  }),
  effect: {
    portKeys: [
      {
        event: DataEvent.onValueInitOrChange,
        effect: ({
          value,
          context,
        }: {
          value: string[];
          context: { node: { ports: { updateAllPorts: (ports: unknown[]) => void } } };
        }) => {
          const { node } = context;
          const defaultPorts = [{ type: 'input' }];
          const newPorts = value.map((portID: string, i: number) => ({
            type: 'output',
            portID,
            location: 'right',
            locationConfig: {
              right: 0,
              top: (i + 1) * CONDITION_ITEM_HEIGHT,
            },
          }));
          node.ports.updateAllPorts([...defaultPorts, ...newPorts]);
        },
      },
    ],
  },
  render: () =>
    h(Fragment, [
      h(Field, { name: 'title' }, {
        default: ({ field }: FieldRenderProps<string>) =>
          h('div', { class: 'demo-free-node-title' }, field.value),
      }),
      h(Field, { name: 'portKeys' }, {
        default: ({ field: { value, onChange } }: FieldRenderProps<string[]>) =>
          h(
            'div',
            {
              class: 'demo-free-node-content',
              style: {
                width: '160px',
                height: `${value.length * CONDITION_ITEM_HEIGHT}px`,
                minHeight: `${2 * CONDITION_ITEM_HEIGHT}px`,
              },
            },
            [
              h('div', [
                h(
                  'button',
                  { type: 'button', onClick: () => onChange(value.concat(`if_${value.length}`)) },
                  'Add Port'
                ),
              ]),
              h('div', { style: { marginTop: '8px' } }, [
                h(
                  'button',
                  {
                    type: 'button',
                    onClick: () => onChange(value.filter((_v, i, arr) => i !== arr.length - 1)),
                  },
                  'Delete Port'
                ),
              ]),
            ]
          ),
      }),
    ]),
};
