/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';
import { mount, type VueWrapper } from '@vue/test-utils';

import { PlaygroundVueProvider, PlaygroundVueRenderer } from '../src';

export function mountPlayground(
  props: Record<string, unknown> = {},
  slotChildren?: () => unknown
): VueWrapper {
  return mount(PlaygroundVueProvider, {
    props,
    slots: {
      default: () =>
        h(PlaygroundVueRenderer, null, slotChildren ? { default: slotChildren } : undefined),
    },
  });
}
