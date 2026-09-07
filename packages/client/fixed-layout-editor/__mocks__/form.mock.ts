/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';
import {
  Field,
  type FieldRenderProps,
  type FormMeta,
  type FormRenderProps,
} from '@flowgram-vue/editor';

export const render = (_props: FormRenderProps<FormData>) => {
  return h(
    Field,
    { name: 'name' },
    {
      default: ({ field: { value, onChange } }: FieldRenderProps<string>) =>
        h('input', { value, onInput: onChange }),
    }
  );
};

export const formMock: FormMeta = {
  render,
};
