/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, type CSSProperties, type Component, type VNode } from 'vue';
import { type IPoint, Rectangle } from '@flowgram-vue/utils';
import {
  type CustomLabelProps,
  type FlowNodeTransitionData,
  type FlowTransitionLabel,
  FlowTransitionLabelEnum,
} from '@flowgram-vue/document';

import { type FlowRendererRegistry } from '../flow-renderer-registry';
import CollapseAdder from './CollapseAdder';
import Collapse from './Collapse';
import BranchDraggableRenderer from './BranchDraggableRenderer';
import Adder from './Adder';

export interface LabelOpts {
  data: FlowNodeTransitionData;
  rendererRegistry: FlowRendererRegistry;
  isViewportVisible: (bounds: Rectangle) => boolean;
  labelsSave: VNode[];
  getLabelColor: (activated?: boolean) => string;
}

const TEXT_LABEL_STYLE: CSSProperties = {
  fontSize: '12px',
  color: '#8F959E',
  textAlign: 'center',
  whiteSpace: 'nowrap',
  backgroundColor: 'var(--g-editor-background)',
  lineHeight: '20px',
};

const LABEL_MAX_WIDTH = 150;
const LABEL_MAX_HEIGHT = 60;

function getLabelBounds(offset: IPoint) {
  return new Rectangle(
    offset.x - LABEL_MAX_WIDTH / 2,
    offset.y - LABEL_MAX_HEIGHT / 2,
    LABEL_MAX_WIDTH,
    LABEL_MAX_HEIGHT
  );
}

export function createLabels(labelProps: LabelOpts): void {
  const { data, rendererRegistry, labelsSave, getLabelColor } = labelProps;
  const { labels, renderData } = data || {};
  const { activated } = renderData || {};

  const renderLabel = (label: FlowTransitionLabel, index: number) => {
    const { offset, renderKey, props, rotate, origin, type } = label || {};
    const offsetX = offset.x;
    const offsetY = offset.y;

    let child = null as VNode | string | null;
    switch (type) {
      case FlowTransitionLabelEnum.BRANCH_DRAGGING_LABEL:
        child = h(BranchDraggableRenderer, {
          labelId: label.labelId || labelProps.data.entity.id,
          rendererRegistry,
          data,
          ...props,
        });
        break;
      case FlowTransitionLabelEnum.ADDER_LABEL:
        child = h(Adder, {
          labelId: label.labelId || labelProps.data.entity.id,
          rendererRegistry,
          data,
          ...props,
        });
        break;

      case FlowTransitionLabelEnum.COLLAPSE_LABEL:
        child = h(Collapse, {
          labelId: label.labelId || labelProps.data.entity.id,
          rendererRegistry,
          data,
          ...props,
        });
        break;

      case FlowTransitionLabelEnum.COLLAPSE_ADDER_LABEL:
        child = h(CollapseAdder, {
          labelId: label.labelId || labelProps.data.entity.id,
          rendererRegistry,
          data,
          ...props,
        });
        break;

      case FlowTransitionLabelEnum.TEXT_LABEL:
        if (!renderKey) {
          return null;
        }
        const text = rendererRegistry.getText(renderKey) || renderKey;
        child = h(
          'div',
          {
            'data-label-id': label.labelId || labelProps.data.entity.id,
            style: {
              ...TEXT_LABEL_STYLE,
              ...props?.style,
              color: getLabelColor(activated),
              transform: rotate ? `rotate(${rotate})` : undefined,
            },
          },
          text
        );
        break;

      case FlowTransitionLabelEnum.CUSTOM_LABEL:
        if (!renderKey) {
          return null;
        }
        try {
          const renderer = rendererRegistry.getRendererComponent(renderKey);
          child = h(renderer.renderer as Component, {
            node: data.entity,
            labelId: label.labelId || labelProps.data.entity.id,
            ...props,
          } as CustomLabelProps);
        } catch (err) {
          console.error(err);
          child = renderKey;
        }
        break;
      default:
        break;
    }

    const originX = typeof origin?.[0] === 'number' ? origin?.[0] : 0.5;
    const originY = typeof origin?.[1] === 'number' ? origin?.[1] : 0.5;

    return h(
      'div',
      {
        key: `${data.entity.id}${index}`,
        'data-label-id': label.labelId || labelProps.data.entity.id,
        style: {
          position: 'absolute',
          left: `${offsetX}px`,
          top: `${offsetY}px`,
          transform: `translate(-${originX * 100}%, -${originY * 100}%)`,
        },
      },
      [child]
    );
  };

  labels.forEach((label, index) => {
    if (labelProps.isViewportVisible(getLabelBounds(label.offset))) {
      const vnode = renderLabel(label, index);
      if (vnode) labelsSave.push(vnode);
    }
  });
}
