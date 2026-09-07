/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { Fragment, h } from 'vue';
import { Field } from '@flowgram-vue/form';
import type { FieldRenderProps } from '@flowgram-vue/form';
import { ValidateTrigger } from '@flowgram-vue/form';

export const defaultFormMeta = {
  validateTrigger: ValidateTrigger.onChange,
  validate: {
    title: ({ value }: { value: string }) => (value ? undefined : 'Title is required'),
  },
  render: () =>
    h(Fragment, [
      h(Field, { name: 'title' }, {
        default: ({ field }: FieldRenderProps<string>) =>
          h('div', { class: 'demo-node-title' }, field.value || 'Node'),
      }),
    ]),
};
