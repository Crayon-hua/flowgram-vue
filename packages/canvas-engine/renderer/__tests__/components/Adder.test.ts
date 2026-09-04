/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { vi, describe, test, expect } from 'vitest';
import { mount } from '@vue/test-utils';

import Adder from '../../src/components/Adder';

vi.mock('../../src/components/utils', () => ({
  DEFAULT_LABEL_ACTIVATE_HEIGHT: 10,
  getTransitionLabelHoverWidth() {
    return 10;
  },
  getTransitionLabelHoverHeight() {
    return 10;
  },
}));

describe.skip('Adder', () => {
  test('should render Adder correctly', () => {
    const data = {
      entity: {
        document: {
          renderState: {
            getNodeDroppingId() {},
            getDragStartEntity() {},
          },
          renderTree: {
            getOriginInfo() {
              return {
                next: null,
              };
            },
          },
        },
      },
    } as any;

    const rendererRegistry = {
      getRendererComponent() {
        return {
          renderer() {
            return 'hello';
          },
        };
      },
    } as any;

    const wrapper = mount(Adder, {
      attrs: { data, rendererRegistry },
    });
    expect(wrapper.text()).toContain('hello');
  });
});
