/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import {
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  shallowRef,
  type CSSProperties,
  type PropType,
} from 'vue';
import { PlaygroundVueContainerKey } from '@flowgram-vue/core';
import type { Disposable } from '@flowgram-vue/utils';

import { MinimapInactiveStyle } from './type';
import { FlowMinimapService } from './service';
import { MinimapDefaultInactiveStyle } from './constant';

export const MinimapRender = defineComponent({
  name: 'MinimapRender',
  props: {
    service: { type: Object as PropType<FlowMinimapService> },
    panelStyles: { type: Object as PropType<CSSProperties>, default: () => ({}) },
    containerStyles: { type: Object as PropType<CSSProperties>, default: () => ({}) },
    inactiveStyle: {
      type: Object as PropType<Partial<MinimapInactiveStyle>>,
      default: () => ({}),
    },
  },
  setup(props) {
    const inactiveStyle = {
      ...MinimapDefaultInactiveStyle,
      ...props.inactiveStyle,
    };
    const playgroundContainer = inject(PlaygroundVueContainerKey, undefined);
    const service = (props.service ||
      playgroundContainer?.get(FlowMinimapService)) as FlowMinimapService;
    const panelRef = shallowRef<HTMLDivElement | null>(null);
    const activated = shallowRef(false);
    let disposer: Disposable | undefined;

    onMounted(() => {
      const canvasContainer = panelRef.value;
      if (canvasContainer && service.canvas) {
        canvasContainer.appendChild(service.canvas);
      }
      disposer = service.onActive((activate: boolean) => {
        activated.value = activate;
      });
      service.setVisible(true);
      service.render();
    });

    onBeforeUnmount(() => {
      disposer?.dispose();
      service.setVisible(false);
    });

    return () => {
      const scale: number = activated.value ? 1 : inactiveStyle.scale;
      const opacity: number = activated.value ? 1 : inactiveStyle.opacity;
      const translateX: number = activated.value ? 0 : inactiveStyle.translateX;
      const translateY: number = activated.value ? 0 : inactiveStyle.translateY;

      return h(
        'div',
        {
          class: 'minimap-container',
          style: {
            position: 'fixed',
            right: '30px',
            bottom: '70px',
            transition: 'all 0.3s ease',
            transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
            opacity,
            transformOrigin: 'bottom right',
            ...props.containerStyles,
          },
        },
        [
          h('div', {
            class: 'minimap-panel',
            style: {
              display: 'flex',
              width: '100%',
              height: '100%',
              borderRadius: '10px',
              backgroundColor: 'rgba(255, 255, 255, 1)',
              border: '0.572px solid rgba(6, 7, 9, 0.10)',
              overflow: 'hidden',
              boxShadow:
                '0px 2.289px 6.867px 0px rgba(0, 0, 0, 0.08), 0px 4.578px 13.733px 0px rgba(0, 0, 0, 0.04)',
              boxSizing: 'border-box',
              padding: '8px',
              ...props.panelStyles,
            },
            'data-flow-editor-selectable': 'false',
            ref: (el: unknown) => {
              panelRef.value = (el as HTMLDivElement) || null;
            },
            onMouseenter: () => {
              service.setActivate(true);
            },
            onMouseleave: () => {
              service.setActivate(false);
            },
            onTouchstartCapture: () => {
              service.setActivate(true);
            },
            onTouchendCapture: () => {
              service.setActivate(false);
            },
          }),
        ]
      );
    };
  },
});
