/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, provide, type VNodeChild } from 'vue';
import type { interfaces } from 'inversify';
import {
  Playground,
  PlaygroundVueContainerKey,
  PlaygroundVueRefKey,
  type PlaygroundContainerFactory,
} from '@flowgram-vue/core';

/**
 * 给 Layer 独立 createApp 注入 playground 容器，使子组件里的 useService / usePlayground 可用。
 */
export const LayerVueProvide = defineComponent({
  name: 'LayerVueProvide',
  props: {
    factory: {
      type: Object,
      required: true,
    },
  },
  setup(props) {
    const factory = props.factory as PlaygroundContainerFactory;
    provide(PlaygroundVueContainerKey, factory as unknown as interfaces.Container);
    try {
      provide(PlaygroundVueRefKey, factory.get(Playground));
    } catch {
      // 测试容器可能重复 bind PlaygroundConfig，此时仅 provide container
    }
  },
  render() {
    return this.$slots.default?.();
  },
});

export function wrapLayerRender(factory: PlaygroundContainerFactory, children: VNodeChild) {
  return h(LayerVueProvide, { factory }, () => children);
}
