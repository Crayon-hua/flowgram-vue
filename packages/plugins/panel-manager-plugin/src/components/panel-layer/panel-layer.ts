/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type CSSProperties, type PropType, type VNode } from 'vue';
import clsx from 'clsx';

import { useGlobalCSS } from '../../composables/use-global-css';
import { PanelArea } from './panel';
import { globalCSS } from './css';

export interface PanelLayerProps {
  /** 模式：悬浮｜挤压 */
  mode?: 'floating' | 'docked';
  className?: string;
  style?: CSSProperties;
  children?: VNode | VNode[];
}

export const PanelLayer = defineComponent({
  name: 'PanelLayer',
  props: {
    mode: { type: String as PropType<'floating' | 'docked'>, default: 'floating' },
    className: { type: String, default: undefined },
    style: { type: Object as PropType<CSSProperties>, default: undefined },
  },
  setup(props, { slots }) {
    useGlobalCSS({
      cssText: globalCSS,
      id: 'flow-panel-layer-css',
    });

    return () =>
      h(
        'div',
        {
          class: clsx(
            'gedit-flow-panel-layer-wrap',
            props.mode === 'docked' && 'gedit-flow-panel-layer-wrap-docked',
            props.mode === 'floating' && 'gedit-flow-panel-layer-wrap-floating',
            props.className
          ),
          style: props.style,
        },
        [
          h('div', { class: 'gedit-flow-panel-left-area' }, [
            h('div', { class: 'gedit-flow-panel-main-area' }, slots.default?.()),
            h('div', { class: 'gedit-flow-panel-bottom-area' }, [
              h(PanelArea, { area: props.mode === 'docked' ? 'docked-bottom' : 'bottom' }),
            ]),
          ]),
          h('div', { class: 'gedit-flow-panel-right-area' }, [
            h(PanelArea, { area: props.mode === 'docked' ? 'docked-right' : 'right' }),
          ]),
        ]
      );
  },
});
