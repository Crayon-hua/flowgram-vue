/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Component, VNode } from 'vue';
import { FlowRendererKey, FlowRendererRegistry } from '@flowgram-vue/renderer';
import { definePluginCreator } from '@flowgram-vue/core';

export type MaterialVueComponent<T = any> = Component | ((props: T) => VNode | null);

export interface MaterialsPluginOptions {
  /**
   * 注册特定的 UI 组件
   */
  components?: Record<FlowRendererKey | string, MaterialVueComponent>;
  /**
   * 注册特定的节点渲染组件
   */
  renderNodes?: Record<string, MaterialVueComponent>;
  /**
   * 默认节点渲染
   */
  renderDefaultNode?: MaterialVueComponent;
  /**
   * 注册渲染的文字
   */
  renderTexts?: Record<string, string>;
}

export const createMaterialsPlugin = definePluginCreator<MaterialsPluginOptions>({
  onInit(ctx, opts) {
    const registry = ctx.get<FlowRendererRegistry>(FlowRendererRegistry);
    /**
     * 注册默认节点渲染
     */
    registry.registerVueComponent(
      FlowRendererKey.NODE_RENDER,
      opts.renderDefaultNode || (() => null)
    );

    /**
     * 注册文案
     */
    if (opts.renderTexts) {
      registry.registerText(opts.renderTexts);
    }
    /**
     * 注册组件
     */
    if (opts.components) {
      Object.keys(opts.components).forEach((key) =>
        registry.registerVueComponent(key, opts.components![key])
      );
    }
    /**
     * 注册单节点渲染
     */
    if (opts.renderNodes) {
      Object.keys(opts.renderNodes).forEach((key) =>
        registry.registerVueComponent(key, opts.renderNodes![key])
      );
    }
  },
});
