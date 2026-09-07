/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import * as backgroundPlugin from '@flowgram-vue/background-plugin';
import {
  createPlaygroundPlugin,
  PlaygroundConfig,
  PlaygroundLayer,
  type Plugin,
  type PluginContext,
  type PluginsProvider,
} from '@flowgram-vue/core';
import * as shortcutsPlugin from '@flowgram-vue/shortcuts-plugin';

import type {
  BackgroundLayerOptions,
  PlaygroundVueProps,
  ShortcutsRegistry,
} from './playground-vue-props';

type BackgroundPluginExports = {
  createBackgroundPlugin?: (options: BackgroundLayerOptions) => Plugin;
};

type ShortcutsPluginExports = {
  createShortcutsPlugin?: (options: {
    registerShortcuts: (registry: ShortcutsRegistry) => void;
  }) => Plugin;
};

export function createPlaygroundVuePreset<CTX extends PluginContext = PluginContext>(
  opts: PlaygroundVueProps<CTX>,
  plugins: Plugin[] = []
): PluginsProvider<CTX> {
  return (ctx: CTX) => {
    plugins = plugins.slice();
    const { createBackgroundPlugin } = backgroundPlugin as BackgroundPluginExports;
    const { createShortcutsPlugin } = shortcutsPlugin as ShortcutsPluginExports;
    /**
     * 注册背景 (放前面插入), 默认打开
     */
    if (opts.background || opts.background === undefined) {
      const backgroundOptions = typeof opts.background === 'object' ? opts.background : {};
      if (typeof createBackgroundPlugin === 'function') {
        plugins.push(createBackgroundPlugin(backgroundOptions));
      }
    }
    /**
     * 注册快捷键
     */
    if (opts.shortcuts && typeof createShortcutsPlugin === 'function') {
      plugins.push(
        createShortcutsPlugin({
          registerShortcuts: (registry) => opts.shortcuts!(registry, ctx),
        })
      );
    }
    /**
     * 注册三方插件
     */
    if (opts.plugins) {
      plugins.push(...opts.plugins(ctx));
    }
    /**
     * 画布生命周期注册
     */
    plugins.push(
      createPlaygroundPlugin<CTX>({
        onBind: (bindConfig) => {
          opts.onBind?.(bindConfig);
        },
        onInit: (ctx) => {
          const playgroundConfig = ctx.get<PlaygroundConfig>(PlaygroundConfig);
          if (opts.playground) {
            if (opts.playground.autoFocus !== undefined) {
              playgroundConfig.autoFocus = opts.playground.autoFocus;
            }
            if (opts.playground.autoResize !== undefined) {
              playgroundConfig.autoResize = opts.playground.autoResize;
            }
          }
          playgroundConfig.autoFocus = false;
          ctx.playground.registerLayer(PlaygroundLayer, opts.playground);
          if (opts.layers) {
            ctx.playground.registerLayers(...opts.layers);
          }
          if (opts.onInit) opts.onInit(ctx);
        },
        onReady(ctx) {
          if (opts.onReady) opts.onReady(ctx);
        },
        onAllLayersRendered() {
          if (opts.onAllLayersRendered) opts.onAllLayersRendered(ctx);
        },
        onDispose() {
          if (opts.onDispose) opts.onDispose(ctx);
        },
        containerModules: opts.containerModules || [],
      })
    );
    return plugins;
  };
}
