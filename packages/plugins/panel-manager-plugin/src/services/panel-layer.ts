/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, provide, Teleport, type VNode } from 'vue';
import { injectable, inject } from 'inversify';
import { domUtils, Disposable } from '@flowgram-vue/utils';
import {
  Layer,
  Playground,
  PlaygroundContainerFactory,
  PlaygroundVueContainerKey,
  PlaygroundVueRefKey,
  PluginContext,
} from '@flowgram-vue/core';

import { PanelLayer as PanelLayerComp } from '../components/panel-layer';
import { PanelManagerConfig } from './panel-config';

@injectable()
export class PanelLayer extends Layer {
  @inject(PanelManagerConfig) private readonly panelConfig: PanelManagerConfig;

  @inject(PluginContext) private readonly pluginContext: PluginContext;

  @inject(PlaygroundContainerFactory)
  private readonly playgroundContainer: PlaygroundContainerFactory;

  readonly panelRoot = domUtils.createDivWithClass('gedit-flow-panel-layer');

  layout: VNode | null = null;

  onReady(): void {
    this.panelConfig.getPopupContainer(this.pluginContext).appendChild(this.panelRoot);
    this.toDispose.push(
      Disposable.create(() => {
        this.panelRoot.remove();
      })
    );
    const commonStyle = {
      pointerEvents: 'none',
      width: '100%',
      height: '100%',
      position: 'absolute',
      left: 0,
      top: 0,
      zIndex: 100,
    };
    domUtils.setStyle(this.panelRoot, commonStyle);
  }

  render(): VNode {
    if (!this.layout) {
      const { children, ...layoutProps } = this.panelConfig.layerProps;
      const playgroundContainer = this.playgroundContainer;
      const panelRoot = this.panelRoot;
      const LayerProvide = defineComponent({
        name: 'PanelLayerProvide',
        setup() {
          provide(PlaygroundVueContainerKey, playgroundContainer as any);
          try {
            provide(PlaygroundVueRefKey, playgroundContainer.get(Playground));
          } catch {
            // ignore
          }
          return () =>
            h(Teleport, { to: panelRoot }, [
              h(PanelLayerComp, layoutProps as any, () => children as any),
            ]);
        },
      });
      this.layout = h(LayerProvide);
    }
    return this.layout;
  }
}
