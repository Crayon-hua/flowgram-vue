/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, type FunctionalComponent } from 'vue';

export const Ellipse: FunctionalComponent = () =>
  h('svg', { width: '8', height: '8', viewBox: '0 0 8 8', fill: 'none' }, [
    h('circle', {
      cx: '4',
      cy: '4',
      r: '3',
      fill: 'white',
      stroke: '#3370FF',
      'stroke-width': '2',
    }),
  ]);

Ellipse.displayName = 'Ellipse';
