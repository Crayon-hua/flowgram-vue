/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { describe, test, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import {
  FlowTransitionLine,
  FlowTransitionLineEnum,
} from '@flowgram-vue/document';

import RoundedTurningLine from '../../src/components/RoundedTurningLine';

vi.mock('../../src/hooks/use-base-color.ts', () => ({
  useBaseColor: () => ({
    baseActivatedColor: '#fff',
    baseColor: '#fff',
  }),
  BASE_DEFAULT_COLOR: '#BBBFC4',
  BASE_DEFAULT_ACTIVATED_COLOR: '#82A7FC',
}));

describe('RoundedTurningLine', () => {
  test('should render RoundedTurningLine correctly', () => {
    const line: FlowTransitionLine = {
      type: FlowTransitionLineEnum.ROUNDED_LINE,
      from: {
        x: 0,
        y: 0,
      },
      to: {
        x: 100,
        y: 100,
      },
      vertices: [
        {
          x: 100,
          y: 0,
        },
      ],
    };

    const wrapper = mount(RoundedTurningLine, { attrs: { ...line } });
    expect(wrapper.find('path').exists()).toBe(true);
  });

  test('should render RoundedTurningLine horizontal & arrow & active', () => {
    const line: FlowTransitionLine = {
      type: FlowTransitionLineEnum.ROUNDED_LINE,
      from: {
        x: 0,
        y: 0,
      },
      to: {
        x: 100,
        y: 100,
      },
      activated: true,
    };

    const wrapper = mount(RoundedTurningLine, {
      attrs: { arrow: true, isHorizontal: true, ...line },
    });
    expect(wrapper.find('path').exists()).toBe(true);
  });

  test('should render with vertices', () => {
    const line: FlowTransitionLine = {
      type: FlowTransitionLineEnum.ROUNDED_LINE,
      from: {
        x: 0,
        y: 0,
      },
      to: {
        x: 100,
        y: 100,
      },
      vertices: [
        {
          x: 0,
          y: 30,
        },
        {
          x: 0,
          y: 30,
          radiusX: 30,
          radiusY: 30,
        },
        {
          x: 0,
          y: 30,
          moveX: 10,
          moveY: 10,
        },
        {
          x: 50,
          y: 50,
        },
      ],
      activated: true,
    };

    const wrapper = mount(RoundedTurningLine, {
      attrs: { arrow: true, isHorizontal: true, ...line },
    });
    expect(wrapper.find('path').exists()).toBe(true);
  });

  test('should hide RoundedTurningLine', () => {
    const line: FlowTransitionLine = {
      type: FlowTransitionLineEnum.ROUNDED_LINE,
      from: {
        x: 0,
        y: 0,
      },
      to: {
        x: 100,
        y: 100,
      },
    };

    const wrapper = mount(RoundedTurningLine, { attrs: { hide: true, ...line } });
    expect(wrapper.find('path').exists()).toBe(false);
  });
});
