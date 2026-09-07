/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type {
  LayerRegistry,
  PlaygroundLayerOptions,
  Plugin,
  PluginBindConfig,
  PluginContext,
} from '@flowgram-vue/core';
import type { interfaces } from 'inversify';
import type { VNodeChild } from 'vue';

/**
 * Background options aligned with `@flowgram-vue/background-plugin`.
 * Inlined until Wave 4 ships the plugin (Wave 0 stub has no named exports).
 */
export interface BackgroundLayerOptions {
  gridSize?: number;
  dotSize?: number;
  dotColor?: string;
  dotOpacity?: number;
  backgroundColor?: string;
  dotFillColor?: string;
  logo?: {
    text?: string;
    imageUrl?: string;
    position?: 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    size?: 'small' | 'medium' | 'large' | number;
    opacity?: number;
    color?: string;
    fontSize?: number;
    fontFamily?: string;
    fontWeight?: 'normal' | 'bold' | 'lighter' | number;
    offset?: { x: number; y: number };
    neumorphism?: {
      enabled?: boolean;
      textColor?: string;
      lightShadowColor?: string;
      darkShadowColor?: string;
      shadowOffset?: number;
      shadowBlur?: number;
      intensity?: number;
      raised?: boolean;
    };
  };
}

/**
 * Shortcuts registry aligned with `@flowgram-vue/shortcuts-plugin`.
 * Inlined until Wave 4 ships the plugin (Wave 0 stub has no named exports).
 */
export interface ShortcutsRegistry {
  shortcutsHandlers: unknown[];
  addHandlers(...handlers: unknown[]): void;
  addHandlersIfNotFound(...handlers: unknown[]): void;
  removeHandler(commandId: string): void;
  has(commandId: string): boolean;
}

/**
 * 画布配置
 */
export interface PlaygroundVueProps<CTX extends PluginContext = PluginContext> {
  /**
   * 背景开关，默认打开
   */
  background?: BackgroundLayerOptions | boolean;
  /**
   * 画布相关配置
   */
  playground?: PlaygroundLayerOptions & {
    autoFocus?: boolean;
    autoResize?: boolean;
  };
  /**
   * 注册快捷键
   */
  shortcuts?: (shortcutsRegistry: ShortcutsRegistry, ctx: CTX) => void;
  /**
   * 插件 IOC 注册，等价于 containerModule
   */
  onBind?: (bindConfig: PluginBindConfig) => void;
  /**
   * 画布模块注册阶段
   */
  onInit?: (ctx: CTX) => void;
  /**
   * 画布事件注册阶段 (一般用于注册 dom 事件)
   */
  onReady?: (ctx: CTX) => void;
  /**
   * 画布所有 layer 第一次渲染完成后触发
   */
  onAllLayersRendered?: (ctx: CTX) => void;
  /**
   * 画布销毁阶段
   */
  onDispose?: (ctx: CTX) => void;
  /**
   * 插件扩展
   */
  plugins?: (ctx: CTX) => Plugin[];
  /**
   * 注册 layer
   */
  layers?: LayerRegistry[];
  /**
   * IOC 模块，用于更底层的插件扩展
   */
  containerModules?: interfaces.ContainerModule[];
  /**
   * 内容 slot（React 版的 children）。组件上请用默认插槽。
   */
  children?: VNodeChild;
  /**
   * 父 IOC 容器
   */
  parentContainer?: interfaces.Container;
}
