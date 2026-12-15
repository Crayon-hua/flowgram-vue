/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import {
  defineComponent,
  h,
  onBeforeUnmount,
  shallowRef,
  Teleport,
  watch,
  type CSSProperties,
  type PropType,
} from 'vue';
import classNames from 'clsx';
import { FlowNodeTransformData } from '@flowgram-vue/document';
import {
  WorkflowHoverService,
  type WorkflowPortEntity,
  usePlaygroundReadonlyState,
  WorkflowLinesManager,
} from '@flowgram-vue/free-layout-core';
import { MouseTouchEvent, useService } from '@flowgram-vue/core';
import type { Disposable } from '@flowgram-vue/utils';

import { PORT_BG_CLASS_NAME } from '../../constants/points';
import CrossHair from './cross-hair';
import './index.css';

export interface WorkflowPortRenderProps {
  entity: WorkflowPortEntity;
  className?: string;
  style?: CSSProperties;
  onClick?: (e: MouseEvent, port: WorkflowPortEntity) => void;
  /** 激活状态颜色 (linked/hovered) */
  primaryColor?: string;
  /** 默认状态颜色 */
  secondaryColor?: string;
  /** 错误状态颜色 */
  errorColor?: string;
  /** 背景颜色 */
  backgroundColor?: string;
}

export const WorkflowPortRender = defineComponent({
  name: 'WorkflowPortRender',
  props: {
    entity: { type: Object as PropType<WorkflowPortEntity>, required: true },
    className: { type: String, default: '' },
    style: { type: Object as PropType<CSSProperties> },
    onClick: {
      type: Function as PropType<(e: MouseEvent, port: WorkflowPortEntity) => void>,
    },
    primaryColor: { type: String },
    secondaryColor: { type: String },
    errorColor: { type: String },
    backgroundColor: { type: String },
  },
  setup(props) {
    const hoverService = useService<WorkflowHoverService>(WorkflowHoverService);
    const linesManager = useService<WorkflowLinesManager>(WorkflowLinesManager);
    const targetElement = shallowRef(props.entity.targetElement);
    const posX = shallowRef(props.entity.relativePosition.x);
    const posY = shallowRef(props.entity.relativePosition.y);
    const hovered = shallowRef(false);
    const linked = shallowRef(Boolean(props.entity?.lines?.length));
    const hasError = shallowRef(props.entity.hasError);
    const readonly = usePlaygroundReadonlyState();

    let disposers: Disposable[] = [];

    const bindEntity = (): void => {
      disposers.forEach((dispose) => dispose.dispose());
      disposers = [];
      const { entity } = props;
      entity.validate();
      hasError.value = entity.hasError;
      disposers.push(
        entity.onEntityChange(() => {
          if (entity.targetElement) {
            if (entity.targetElement !== targetElement.value) {
              targetElement.value = entity.targetElement;
            }
            return;
          }
          const newPos = entity.relativePosition;
          posX.value = Math.round(newPos.x);
          posY.value = Math.round(newPos.y);
        }),
        entity.node.getData(FlowNodeTransformData)!.onDataChange(() => {
          const newPos = entity.relativePosition;
          posX.value = Math.round(newPos.x);
          posY.value = Math.round(newPos.y);
        }),
        hoverService.onHoveredChange(() => {
          hovered.value = hoverService.isHovered(entity.id);
        }),
        entity.onErrorChanged(() => {
          hasError.value = entity.hasError;
        }),
        linesManager.onAvailableLinesChange(() => {
          setTimeout(() => {
            if (linesManager.disposed || entity.disposed) return;
            linked.value = Boolean(entity.lines.length);
          }, 0);
        })
      );
    };

    watch(
      () => [props.entity, targetElement.value],
      () => bindEntity(),
      { immediate: true }
    );

    onBeforeUnmount(() => {
      disposers.forEach((dispose) => dispose.dispose());
    });

    return () => {
      const { entity, onClick } = props;
      const { disabled } = entity;
      const className = classNames('workflow-port-render', props.className || '', {
        hovered: !readonly.value && hovered.value && !disabled,
        linked: linked.value,
      });

      const colorStyles: Record<string, string> = {};
      if (props.primaryColor) {
        colorStyles['--g-workflow-port-color-primary'] = props.primaryColor;
      }
      if (props.secondaryColor) {
        colorStyles['--g-workflow-port-color-secondary'] = props.secondaryColor;
      }
      if (props.errorColor) {
        colorStyles['--g-workflow-port-color-error'] = props.errorColor;
      }
      if (props.backgroundColor) {
        colorStyles['--g-workflow-port-color-background'] = props.backgroundColor;
      }

      const combinedStyle = targetElement.value
        ? { ...props.style, ...colorStyles }
        : { ...props.style, ...colorStyles, left: `${posX.value}px`, top: `${posY.value}px` };

      const content = h(
        'div',
        {
          class: className,
          style: combinedStyle,
          onClick: (e: MouseEvent) => onClick?.(e, entity),
          onTouchstart: (e: TouchEvent) => {
            if (!onClick) {
              return;
            }
            MouseTouchEvent.onTouched(e, (mouseEvent) => {
              onClick(mouseEvent as unknown as MouseEvent, entity);
            });
          },
          'data-port-entity-id': entity.id,
          'data-port-entity-type': entity.portType,
          'data-testid': 'sdk.workflow.canvas.node.port',
        },
        [
          h('div', { class: classNames('bg-circle', 'workflow-bg-circle') }),
          h(
            'div',
            {
              class: classNames({
                bg: true,
                [PORT_BG_CLASS_NAME]: true,
                'workflow-point-bg': true,
                hasError: hasError.value,
              }),
            },
            [h(CrossHair)]
          ),
          h('div', { class: 'focus-circle' }),
        ]
      );

      if (targetElement.value) {
        return h(Teleport, { to: targetElement.value }, [content]);
      }
      return content;
    };
  },
});
