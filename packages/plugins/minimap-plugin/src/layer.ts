/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, type VNode } from 'vue';
import { inject, injectable } from 'inversify';
import { domUtils } from '@flowgram-vue/utils';
import {
  FlowNodeEntity,
  FlowNodeTransformData,
  FlowDocumentTransformerEntity,
} from '@flowgram-vue/document';
import {
  Layer,
  observeEntityDatas,
  observeEntity,
  PlaygroundConfigEntity,
  PlaygroundContainerFactory,
} from '@flowgram-vue/core';

import { wrapLayerRender } from './wrap-layer-render';
import { MinimapLayerOptions } from './type';
import { FlowMinimapService } from './service';
import { MinimapRender } from './component';

@injectable()
export class FlowMinimapLayer extends Layer<MinimapLayerOptions> {
  public static type = 'FlowMinimapLayer';

  @inject(FlowMinimapService) private readonly service: FlowMinimapService;

  @inject(PlaygroundContainerFactory) private readonly playgroundContainer: PlaygroundContainerFactory;

  @observeEntityDatas(FlowNodeEntity, FlowNodeTransformData)
  transformDatas: FlowNodeTransformData[];

  @observeEntity(PlaygroundConfigEntity) configEntity: PlaygroundConfigEntity;

  @observeEntity(FlowDocumentTransformerEntity)
  readonly documentTransformer: FlowDocumentTransformerEntity;

  public readonly node: HTMLElement;

  private readonly className = 'gedit-minimap-layer gedit-playground-layer';

  constructor() {
    super();
    this.node = domUtils.createDivWithClass(this.className);
    this.node.style.zIndex = '9999';
  }

  public render(): VNode | null {
    if (this.documentTransformer.loading) return null;
    this.documentTransformer.refresh();
    this.service.render();
    if (this.options.disableLayer) {
      return null;
    }
    return wrapLayerRender(
      this.playgroundContainer,
      h(MinimapRender, {
        service: this.service,
        panelStyles: this.options.panelStyles,
        containerStyles: this.options.containerStyles,
        inactiveStyle: this.options.inactiveStyle,
      })
    );
  }
}
