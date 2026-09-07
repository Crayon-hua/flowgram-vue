/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { h } from 'vue';

import { Field } from '@flowgram-vue/form';
import type { FieldRenderProps } from '@flowgram-vue/form';
import { ValidateTrigger } from '@flowgram-vue/form';

import FieldWrapper from './components/field-wrapper.vue';

const render = () =>
  h('div', { class: 'demo-node-content' }, [
    h('div', { class: 'demo-node-title' }, 'Basic Node'),
    h(Field, { name: 'name' }, {
      default: ({ field, fieldState }: FieldRenderProps<string>) =>
        h(
          FieldWrapper,
          { required: true, title: 'Name', error: fieldState?.errors?.[0]?.message },
          {
            default: () =>
              h('input', {
                value: field.value,
                onInput: (e: Event) => field.onChange?.((e.target as HTMLInputElement).value),
              }),
          }
        ),
    }),
    h(Field, { name: 'city' }, {
      default: ({ field, fieldState }: FieldRenderProps<string>) =>
        h(
          FieldWrapper,
          { required: true, title: 'City', error: fieldState?.errors?.[0]?.message },
          {
            default: () =>
              h('input', {
                value: field.value,
                onInput: (e: Event) => field.onChange?.((e.target as HTMLInputElement).value),
              }),
          }
        ),
    }),
  ]);

export const DEFAULT_FORM_META = {
  render,
  defaultValues: { name: 'Tina', city: 'Hangzhou' },
  validateTrigger: ValidateTrigger.onChange,
  validate: {
    name: ({ value }: { value: string }) => {
      if (!value) {
        return 'Name is required';
      }
      return undefined;
    },
    city: ({ value }: { value: string }) => {
      if (!value) {
        return 'City is required';
      }
      return undefined;
    },
  },
};
