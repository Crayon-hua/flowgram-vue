/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type Component, type PropType } from 'vue';
import clsx from 'clsx';
import { type IPoint } from '@flowgram-vue/utils';
import { FlowRendererKey } from '@flowgram-vue/renderer';
import { WorkflowLineRenderData } from '@flowgram-vue/free-layout-core';

import { type ArrowRendererComponent } from '../../types/arrow-renderer';
import { LineRenderProps } from '../../type';
import { posWithShrink } from '../../contributions/utils';
import { STROKE_WIDTH_SLECTED, STROKE_WIDTH } from '../../constants/points';
import { ArrowRenderer } from './arrow';
import './index.css';

const PADDING = 12;

export const LineSVG = defineComponent({
  name: 'LineSVG',
  props: {
    color: { type: String },
    selected: { type: Boolean, default: false },
    hovered: { type: Boolean, default: false },
    line: { type: Object as PropType<LineRenderProps['line']>, required: true },
    lineType: { type: [String, Number] as PropType<LineRenderProps['lineType']> },
    version: { type: String, required: true },
    strokePrefix: { type: String },
    rendererRegistry: {
      type: Object as PropType<LineRenderProps['rendererRegistry']>,
    },
  },
  setup(props, { slots }) {
    return () => {
      const { line, color, selected, strokePrefix, rendererRegistry } = props;
      const { position, reverse, hideArrow, vertical } = line;

      const renderData = line.getData(WorkflowLineRenderData);
      const { bounds, path: bezierPath } = renderData;

      const toRelative = (p: IPoint): IPoint => ({
        x: p.x - bounds.x + PADDING,
        y: p.y - bounds.y + PADDING,
      });

      const fromPos = toRelative(position.from);
      const toPos = toRelative(position.to);

      const arrowToPos: IPoint = posWithShrink(toPos, position.to.location, line.uiState.shrink);
      const arrowFromPos: IPoint = posWithShrink(
        fromPos,
        position.from.location,
        line.uiState.shrink
      );

      const strokeWidth = selected
        ? line.uiState.strokeWidthSelected ?? STROKE_WIDTH_SLECTED
        : line.uiState.strokeWidth ?? STROKE_WIDTH;

      const strokeID = strokePrefix ? `${strokePrefix}-${line.id}` : line.id;

      const CustomArrowRenderer = rendererRegistry?.tryToGetRendererComponent(
        FlowRendererKey.ARROW_RENDERER
      )?.renderer as ArrowRendererComponent | undefined;
      const ArrowComponent = (CustomArrowRenderer || ArrowRenderer) as Component;

      const pathNode = h('path', {
        d: bezierPath,
        fill: 'none',
        stroke: `url(#${strokeID})`,
        'stroke-width': strokeWidth,
        class: line.processing || line.flowing ? 'dashed-line flowing-line' : '',
      });

      return h(
        'div',
        {
          class: clsx('gedit-flow-activity-edge', line.className),
          style: {
            ...line.uiState.style,
            left: `${bounds.x - PADDING}px`,
            top: `${bounds.y - PADDING}px`,
            position: 'absolute',
          },
        },
        [
          slots.default?.(),
          h(
            'svg',
            {
              width: bounds.width + PADDING * 2,
              height: bounds.height + PADDING * 2,
            },
            [
              h('defs', null, [
                h(
                  'linearGradient',
                  {
                    x1: vertical ? '100%' : '0%',
                    y1: vertical ? '0%' : '100%',
                    x2: '100%',
                    y2: '100%',
                    id: strokeID,
                    gradientUnits: 'userSpaceOnUse',
                  },
                  [
                    h('stop', { 'stop-color': color, offset: '0%' }),
                    h('stop', { 'stop-color': color, offset: '100%' }),
                  ]
                ),
              ]),
              h('g', null, [
                pathNode,
                h(ArrowComponent, {
                  id: strokeID,
                  pos: reverse ? arrowFromPos : arrowToPos,
                  strokeWidth,
                  location: reverse ? position.from.location : position.to.location,
                  hide: hideArrow,
                  line,
                }),
              ]),
            ]
          ),
        ]
      );
    };
  },
});
