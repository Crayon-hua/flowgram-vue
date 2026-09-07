/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { VNode } from 'vue';
import { h } from 'vue';
import { Rectangle } from '@flowgram-vue/utils';
import {
  FlowDragService,
  type FlowNodeTransitionData,
  type FlowTransitionLine,
  FlowTransitionLineEnum,
  DefaultSpacingKey,
} from '@flowgram-vue/document';
import { getDefaultSpacing } from '@flowgram-vue/document';

import { type FlowRendererRegistry } from '../flow-renderer-registry';
import StraightLine from './StraightLine';
import RoundedTurningLine from './RoundedTurningLine';
import CustomLine from './CustomLine';

export interface PropsType {
  data: FlowNodeTransitionData;
  rendererRegistry: FlowRendererRegistry;
  isViewportVisible: (bounds: Rectangle) => boolean;
  linesSave: VNode[];
  dragService: FlowDragService;
}

export function createLines(props: PropsType): void {
  const { data, rendererRegistry, linesSave, dragService } = props;
  const { lines, entity } = data || {};

  const radius = getDefaultSpacing(entity, DefaultSpacingKey.ROUNDED_LINE_RADIUS);
  const xRadius = getDefaultSpacing(entity, DefaultSpacingKey.ROUNDED_LINE_X_RADIUS);
  const yRadius = getDefaultSpacing(entity, DefaultSpacingKey.ROUNDED_LINE_Y_RADIUS);

  const renderLine = (line: FlowTransitionLine, index: number) => {
    const { renderData } = data;
    const { isVertical } = data.entity;
    const { lineActivated } = renderData || {};

    const draggingLineHide =
      (line.type === FlowTransitionLineEnum.DRAGGING_LINE || line.isDraggingLine) &&
      !dragService.isDroppableBranch(data.entity, line.side);

    const draggingLineActivated =
      (line.type === FlowTransitionLineEnum.DRAGGING_LINE || line.isDraggingLine) &&
      data.entity?.id === dragService.dropNodeId &&
      line.side === dragService.labelSide;

    switch (line.type) {
      case FlowTransitionLineEnum.STRAIGHT_LINE:
        return h(StraightLine, {
          key: `${data.entity.id}_${index}`,
          lineId: data.entity.id,
          activated: lineActivated,
          ...line,
        });

      case FlowTransitionLineEnum.DIVERGE_LINE:
      case FlowTransitionLineEnum.DRAGGING_LINE:
      case FlowTransitionLineEnum.MERGE_LINE:
      case FlowTransitionLineEnum.ROUNDED_LINE:
        return h(RoundedTurningLine, {
          key: `${data.entity.id}_${index}`,
          lineId: data.entity.id,
          isHorizontal: !isVertical,
          activated: lineActivated || draggingLineActivated,
          radius,
          ...line,
          xRadius,
          yRadius,
          hide: draggingLineHide,
        });

      case FlowTransitionLineEnum.CUSTOM_LINE:
        return h(CustomLine, {
          key: `${data.entity.id}_${index}`,
          lineId: data.entity.id,
          ...line,
          rendererRegistry,
        });

      default:
        break;
    }

    return undefined;
  };
  lines.forEach((line, index) => {
    const bounds = Rectangle.createRectangleWithTwoPoints(line.from, line.to).pad(10);
    if (props.isViewportVisible(bounds)) {
      const vnode = renderLine(line, index);
      if (vnode) linesSave.push(vnode);
    }
  });
}
