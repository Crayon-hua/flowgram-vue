/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type CSSProperties } from 'vue';

import { PanelLayer, type PanelLayerProps } from './panel-layer';

export type DockedPanelLayerProps = Omit<PanelLayerProps, 'mode'>;

export const DockedPanelLayer = defineComponent({
  name: 'DockedPanelLayer',
  setup(_props: DockedPanelLayerProps, { attrs, slots }) {
    return () =>
      h(
        PanelLayer,
        {
          mode: 'docked',
          className: attrs.className as string | undefined,
          style: attrs.style as CSSProperties | undefined,
        },
        {
          default: () => slots.default?.(),
        }
      );
  },
});
