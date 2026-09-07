/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type PropType } from 'vue';

import { IPoint } from '@flowgram-vue/utils';
import { LinePointLocation } from '@flowgram-vue/free-layout-core';

import { type ArrowRendererProps } from '../../types/arrow-renderer';
import { LINE_OFFSET } from '../../constants/lines';

function getArrowPath(pos: IPoint, location: LinePointLocation): string {
  switch (location) {
    case 'left':
      return `M ${pos.x - LINE_OFFSET},${pos.y - LINE_OFFSET} L ${pos.x},${pos.y} L ${
        pos.x - LINE_OFFSET
      },${pos.y + LINE_OFFSET}`;
    case 'right':
      return `M ${pos.x + LINE_OFFSET},${pos.y + LINE_OFFSET} L ${pos.x},${pos.y} L ${
        pos.x + LINE_OFFSET
      },${pos.y - LINE_OFFSET}`;
    case 'bottom':
      return `M ${pos.x - LINE_OFFSET},${pos.y + LINE_OFFSET} L ${pos.x},${pos.y} L ${
        pos.x + LINE_OFFSET
      },${pos.y + LINE_OFFSET}`;
    case 'top':
      return `M ${pos.x - LINE_OFFSET},${pos.y - LINE_OFFSET} L ${pos.x},${pos.y} L ${
        pos.x + LINE_OFFSET
      },${pos.y - LINE_OFFSET}`;
  }
}

export const ArrowRenderer = defineComponent({
  name: 'ArrowRenderer',
  props: {
    id: { type: String, required: true },
    pos: { type: Object as PropType<IPoint>, required: true },
    location: { type: String as PropType<LinePointLocation>, required: true },
    strokeWidth: { type: Number, required: true },
    hide: { type: Boolean, default: false },
    line: { type: Object as PropType<ArrowRendererProps['line']>, required: true },
  },
  setup(props) {
    return () => {
      if (props.hide) {
        return null;
      }
      const arrowPath = getArrowPath(props.pos, props.location);
      return h('path', {
        d: arrowPath,
        'stroke-linecap': 'round',
        stroke: `url(#${props.id})`,
        fill: 'none',
        'stroke-width': props.strokeWidth,
      });
    };
  },
});
