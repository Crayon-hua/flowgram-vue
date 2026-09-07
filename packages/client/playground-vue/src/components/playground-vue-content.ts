/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { usePlayground } from '@flowgram-vue/core';
import { defineComponent, type CSSProperties, type PropType } from 'vue';

import { PlaygroundContentLayer } from '../layers/playground-content-layer';

export const PlaygroundVueContent = defineComponent({
  name: 'PlaygroundVueContent',
  props: {
    className: String,
    style: Object as PropType<CSSProperties>,
  },
  setup(props, { slots }) {
    const playground = usePlayground();
    return () => {
      const layer = playground.getLayer(PlaygroundContentLayer);
      layer?.updateOptions({
        className: props.className,
        style: props.style,
        children: slots.default?.(),
      });
      return null;
    };
  },
});
