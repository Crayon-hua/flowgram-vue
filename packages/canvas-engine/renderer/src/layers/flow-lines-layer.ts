/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, type VNode } from 'vue';
import { groupBy, throttle } from 'lodash-es';
import { inject, injectable } from 'inversify';
import { domUtils } from '@flowgram-vue/utils';
import {
  FlowDocument,
  FlowDocumentTransformerEntity,
  FlowNodeEntity,
  FlowNodeTransitionData,
  FlowRendererStateEntity,
  FlowDragService,
} from '@flowgram-vue/document';
import { Layer, observeEntity, observeEntityDatas, PlaygroundContainerFactory } from '@flowgram-vue/core';

import { wrapLayerRender } from '../layer-vue-provide';
import { FlowRendererRegistry } from '../flow-renderer-registry';
import { createLines } from '../components/LinesRenderer';

@injectable()
export class FlowLinesLayer extends Layer {
  @inject(FlowDocument) readonly document: FlowDocument;

  @inject(FlowDragService)
  protected readonly dragService: FlowDragService;

  @inject(FlowRendererRegistry) readonly rendererRegistry: FlowRendererRegistry;

  @inject(PlaygroundContainerFactory) readonly playgroundContainer: PlaygroundContainerFactory;

  node = domUtils.createDivWithClass('gedit-flow-lines-layer');

  @observeEntity(FlowDocumentTransformerEntity)
  readonly documentTransformer: FlowDocumentTransformerEntity;

  @observeEntity(FlowRendererStateEntity)
  readonly flowRenderState: FlowRendererStateEntity;

  /**
   * 监听 transition 变化
   */
  @observeEntityDatas(FlowNodeEntity, FlowNodeTransitionData)
  _transitions: FlowNodeTransitionData[];

  get transitions(): FlowNodeTransitionData[] {
    return this.document.getRenderDatas<FlowNodeTransitionData>(FlowNodeTransitionData);
  }

  /**
   * 可视区域变化
   */
  onViewportChange: ReturnType<typeof throttle> = throttle(() => {
    this.render();
  }, 100);

  onZoom() {
    const svgContainer = this.node!.querySelector('svg.flow-lines-container')!;
    svgContainer?.setAttribute?.('viewBox', this.viewBox);
  }

  onReady() {
    this.node.style.zIndex = '1';
  }

  get viewBox(): string {
    const ratio = 1000 / this.config.finalScale;
    return `0 0 ${ratio} ${ratio}`;
  }

  render() {
    const allLines: VNode[] = [];
    const isViewportVisible = this.config.isViewportVisible.bind(this.config);
    if (this.documentTransformer.loading) return null;
    this.documentTransformer.refresh();

    this.transitions.forEach((transition) => {
      createLines({
        data: transition,
        rendererRegistry: this.rendererRegistry,
        isViewportVisible,
        linesSave: allLines,
        dragService: this.dragService,
      });
    });

    const { activateLines = [], normalLines = [] } = groupBy(allLines, (line) =>
      line.props?.activated ? 'activateLines' : 'normalLines'
    );
    const resultLines = [...normalLines, ...activateLines];

    return wrapLayerRender(
      this.playgroundContainer,
      h(
        'svg',
        {
          class: 'flow-lines-container',
          width: '1000',
          height: '1000',
          overflow: 'visible',
          viewBox: this.viewBox,
          xmlns: 'http://www.w3.org/2000/svg',
        },
        resultLines
      )
    );
  }
}
