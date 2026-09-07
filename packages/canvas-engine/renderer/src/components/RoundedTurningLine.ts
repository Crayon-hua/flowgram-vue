/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, defineComponent, h, inject } from 'vue';
import type { Component } from 'vue';
import { isNil } from 'lodash-es';
import { Point } from '@flowgram-vue/utils';
import { type FlowTransitionLine } from '@flowgram-vue/document';
import { PlaygroundVueContainerKey } from '@flowgram-vue/core';

import { useBaseColor } from '../hooks/use-base-color';
import { DEFAULT_LINE_ATTRS, DEFAULT_RADIUS, getHorizontalVertices, getVertices } from './utils';
import MarkerArrow, { MARK_ARROW_ID } from './MarkerArrow';
import MarkerActivatedArrow, { MARK_ACTIVATED_ARROW_ID } from './MarkerActivatedArrow';
import { FlowRendererKey, FlowRendererRegistry } from '../flow-renderer-registry';

interface PropsType extends FlowTransitionLine {
  radius?: number;
  hide?: boolean;
  xRadius?: number;
  yRadius?: number;
}

const MarkerDefs = defineComponent({
  name: 'MarkerDefs',
  props: {
    id: { type: String, required: true },
    activated: { type: Boolean, default: false },
  },
  setup(props) {
    const container = inject(PlaygroundVueContainerKey, null as any);
    return () => {
      const renderRegistry = container?.get?.(FlowRendererRegistry) as
        | FlowRendererRegistry
        | undefined;
      const ArrowRenderer = renderRegistry?.tryToGetRendererComponent(
        props.activated ? FlowRendererKey.MARKER_ACTIVATE_ARROW : FlowRendererKey.MARKER_ARROW
      );
      if (ArrowRenderer) {
        return h(ArrowRenderer.renderer as Component, { id: props.id, activated: props.activated });
      }
      if (props.activated) {
        return h('defs', null, [h(MarkerActivatedArrow, { id: props.id })]);
      }
      return h('defs', null, [h(MarkerArrow, { id: props.id })]);
    };
  },
});

/**
 * 圆角转弯线
 */
const RoundedTurningLine = defineComponent({
  name: 'RoundedTurningLine',
  inheritAttrs: false,
  setup(_, { attrs }) {
    const props = attrs as unknown as PropsType;
    const { baseActivatedColor, baseColor } = useBaseColor();

    const realVertices = computed(() => {
      const { vertices, xRadius, yRadius } = props;
      return (
        vertices ||
        (props.isHorizontal
          ? getHorizontalVertices(props, xRadius, yRadius)
          : getVertices(props, xRadius, yRadius))
      );
    });

    const middleStr = computed(() => {
      const { radius = DEFAULT_RADIUS, from, to } = props;
      const vertices = realVertices.value;
      return vertices
        .map((point, idx) => {
          const prev = vertices[idx - 1] || from;
          const next = vertices[idx + 1] || to;

          const prevDelta = { x: Math.abs(prev.x - point.x), y: Math.abs(prev.y - point.y) };
          const nextDelta = { x: Math.abs(next.x - point.x), y: Math.abs(next.y - point.y) };

          const isRightAngleX = prevDelta.x === 0 && nextDelta.y === 0;
          const isRightAngleY = prevDelta.y === 0 && nextDelta.x === 0;
          const isRightAngle = isRightAngleX || isRightAngleY;

          if (!isRightAngle) {
            console.error(`vertex ${point.x},${point.y} is not right angle`);
          }

          const inPoint = new Point().copyFrom(point);
          const outPoint = new Point().copyFrom(point);
          const radiusX = isNil(point.radiusX) ? radius : point.radiusX;
          const radiusY = isNil(point.radiusY) ? radius : point.radiusY;
          let rx = radiusX;
          let ry = radiusY;

          if (isRightAngleX) {
            ry = Math.min(prevDelta.y, radiusY);
            const moveY = isNil(point.moveY) ? ry : point.moveY;
            inPoint.y += from.y < point.y ? -moveY : +moveY;

            rx = Math.min(nextDelta.x, radiusX);
            const moveX = isNil(point.moveX) ? rx : point.moveX;
            outPoint.x += to.x < point.x ? -moveX : +moveX;
          }

          if (isRightAngleY) {
            rx = Math.min(prevDelta.x, radiusX);
            const moveX = isNil(point.moveX) ? rx : point.moveX;
            inPoint.x += from.x < point.x ? -moveX : +moveX;

            ry = Math.min(nextDelta.y, radiusY);
            const moveY = isNil(point.moveY) ? ry : point.moveY;
            outPoint.y += to.y < point.y ? -moveY : +moveY;
          }

          if (point.radiusOverflow === 'truncate') {
            rx = radiusX;
            ry = radiusY;
          }

          const crossProduct =
            (point.x - inPoint.x) * (outPoint.y - inPoint.y) -
            (point.y - inPoint.y) * (outPoint.x - inPoint.x);
          const isClockWise = crossProduct > 0;

          return `L ${inPoint.x} ${inPoint.y} A ${rx} ${ry} 0 0 ${isClockWise ? 1 : 0} ${
            outPoint.x
          } ${outPoint.y}`;
        })
        .join(' ');
    });

    return () => {
      const { hide, from, to, arrow, activated, style } = props;
      if (hide) {
        return null;
      }

      const pathStr = `M ${from.x} ${from.y} ${middleStr.value} L ${to.x} ${to.y}`;
      const markerId = activated
        ? `${MARK_ACTIVATED_ARROW_ID}${props.lineId}`
        : `${MARK_ARROW_ID}${props.lineId}`;

      return [
        arrow ? h(MarkerDefs, { id: markerId, activated }) : null,
        h('path', {
          'data-line-id': props.lineId,
          d: pathStr,
          ...DEFAULT_LINE_ATTRS,
          stroke: activated ? baseActivatedColor : baseColor,
          ...(arrow
            ? {
                markerEnd: `url(#${markerId})`,
              }
            : {}),
          style,
        }),
      ];
    };
  },
});

export default RoundedTurningLine;
