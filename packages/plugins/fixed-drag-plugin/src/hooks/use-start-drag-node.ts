/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { usePlayground } from '@flowgram-vue/core';
import { FlowDragLayer } from '@flowgram-vue/renderer';

export function useStartDragNode() {
  const playground = usePlayground();

  const dragLayer = playground.getLayer(FlowDragLayer);

  return {
    startDrag: dragLayer ? dragLayer.startDrag.bind(dragLayer) : (_e: unknown) => {},
    dragOffset: dragLayer
      ? dragLayer.dragOffset
      : {
        x: 0,
        y: 0,
      },
  };
}
