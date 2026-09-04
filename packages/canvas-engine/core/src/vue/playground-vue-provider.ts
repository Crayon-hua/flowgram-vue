/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { type interfaces } from 'inversify';
import { defineComponent, onBeforeUnmount, onMounted, provide, type PropType } from 'vue';

import { PluginContext, loadPlugins, type PluginsProvider } from '../plugin';
import { createPlaygroundContainer } from '../playground-container';
import { Playground } from '../playground';
import { PlaygroundContext } from '../common';
import {
  PlaygroundVueContainerKey,
  PlaygroundVueContextKey,
  PlaygroundVueRefKey,
} from './playground-vue-context';

export interface PlaygroundVueProviderProps {
  containerModules?: interfaces.ContainerModule[];
  parentContainer?: interfaces.Container;
  playgroundContainer?: interfaces.Container;
  playgroundContext?: any;
  autoFocus?: boolean;
  autoResize?: boolean;
  zoomEnable?: boolean;
  plugins?: PluginsProvider<any>;
  customPluginContext?: (container: interfaces.Container) => PluginContext;
}

/**
 * Playground Vue 容器：创建 inversify 容器并 provide 给子组件
 */
export const PlaygroundVueProvider = defineComponent({
  name: 'PlaygroundVueProvider',
  props: {
    containerModules: Array as PropType<interfaces.ContainerModule[]>,
    parentContainer: Object as PropType<interfaces.Container>,
    playgroundContainer: Object as PropType<interfaces.Container>,
    playgroundContext: { type: null as unknown as PropType<any>, default: undefined },
    autoFocus: { type: Boolean, default: true },
    autoResize: { type: Boolean, default: true },
    zoomEnable: { type: Boolean, default: true },
    plugins: Function as PropType<PluginsProvider<any>>,
    customPluginContext: Function as PropType<(container: interfaces.Container) => PluginContext>,
  },
  setup(props, { slots, expose }) {
    const container = (() => {
      let flowContainer: interfaces.Container;
      if (props.playgroundContainer) {
        flowContainer = props.playgroundContainer;
      } else {
        flowContainer = createPlaygroundContainer(
          {
            autoFocus: props.autoFocus,
            autoResize: props.autoResize,
            zoomEnable: props.zoomEnable,
          },
          props.parentContainer
        );
        if (props.playgroundContext) {
          flowContainer.rebind(PlaygroundContext).toConstantValue(props.playgroundContext);
        }
        if (props.containerModules) {
          props.containerModules.forEach((module) => flowContainer.load(module));
        }
      }
      return flowContainer;
    })();

    const playground = (() => {
      const instance = container.get(Playground);
      let ctx: PluginContext;
      if (props.customPluginContext) {
        ctx = props.customPluginContext(container);
        container.rebind(PluginContext).toConstantValue(ctx);
      } else {
        ctx = container.get<PluginContext>(PluginContext);
      }
      if (props.plugins) {
        loadPlugins(props.plugins(ctx), container);
      }
      instance.init();
      return instance;
    })();

    provide(PlaygroundVueContainerKey, container);
    provide(PlaygroundVueRefKey, playground);
    provide(PlaygroundVueContextKey, props.playgroundContext);

    const pluginContext = container.get<PluginContext>(PluginContext);
    expose(pluginContext);

    let effectSignal = 0;
    onMounted(() => {
      effectSignal += 1;
    });
    onBeforeUnmount(() => {
      // 开发环境下延迟处理 dispose，防止 HMR / Strict 双调用卸载
      if (process.env.NODE_ENV === 'development') {
        const FRAME = 16;
        setTimeout(() => {
          effectSignal -= 1;
          if (effectSignal === 0) {
            playground.dispose();
          }
        }, FRAME);
        return;
      }
      playground.dispose();
    });

    return () => slots.default?.();
  },
});
