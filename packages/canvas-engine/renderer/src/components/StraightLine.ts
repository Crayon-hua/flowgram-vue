/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';
import type { FlowTransitionLine } from '@flowgram-vue/document';

import { useBaseColor } from '../hooks/use-base-color';
import { DEFAULT_LINE_ATTRS } from './utils';

const StraightLine = defineComponent({
  name: 'StraightLine',
  inheritAttrs: false,
  setup(_, { attrs }) {
    const line = attrs as unknown as FlowTransitionLine;
    const { baseColor, baseActivatedColor } = useBaseColor();
    return () => {
      const { from, to, activated, style } = line;
      return h('path', {
        'data-line-id': line.lineId,
        d: `M ${from.x} ${from.y} L ${to.x} ${to.y}`,
        ...DEFAULT_LINE_ATTRS,
        stroke: activated ? baseActivatedColor : baseColor,
        style,
      });
    };
  },
});

export default StraightLine;
