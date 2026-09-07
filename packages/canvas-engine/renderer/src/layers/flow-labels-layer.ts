/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { Fragment, h, type VNode } from 'vue';
import { throttle } from 'lodash-es';
import { inject, injectable, optional } from 'inversify';
import { domUtils } from '@flowgram-vue/utils';
import {
  FlowDocument,
  FlowDocumentOptions,
  FlowDocumentTransformerEntity,
  FlowNodeEntity,
  FlowNodeTransitionData,
  FlowRendererStateEntity,
} from '@flowgram-vue/document';
import { Layer, observeEntity, observeEntityDatas, PlaygroundContainerFactory } from '@flowgram-vue/core';

import { wrapLayerRender } from '../layer-vue-provide';
import { getBaseColor } from '../hooks/use-base-color';
import { FlowRendererRegistry } from '../flow-renderer-registry';
import { createLabels } from '../components/LabelsRenderer';

@injectable()
export class FlowLabelsLayer extends Layer {
  @inject(FlowDocument) readonly document: FlowDocument;

  @inject(FlowRendererRegistry) readonly rendererRegistry: FlowRendererRegistry;

  @inject(PlaygroundContainerFactory) readonly playgroundContainer: PlaygroundContainerFactory;

  @optional()
  @inject(FlowDocumentOptions)
  readonly documentOptions?: FlowDocumentOptions;

  node = domUtils.createDivWithClass('gedit-flow-labels-layer');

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
   * 监听缩放，目前采用整体缩放
   * @param scale
   */
  onZoom(scale: number) {
    this.node!.style.transform = `scale(${scale})`;
  }

  /**
   * 可视区域变化
   */
  onViewportChange: ReturnType<typeof throttle> = throttle(() => {
    this.render();
  }, 100);

  onReady() {
    // 图层顺序调整：节点 > label > 线条
    // 节点 z-index: 10
    this.node.style.zIndex = '9';
  }

  /**
   * 监听readonly和 disabled 状态 并刷新layer, 并刷新
   */
  onReadonlyOrDisabledChange() {
    this.render();
  }

  render() {
    const labels: VNode[] = [];
    if (this.documentTransformer?.loading) return null;
    this.documentTransformer?.refresh?.();
    const { baseActivatedColor, baseColor } = getBaseColor(this.documentOptions);
    const isViewportVisible = this.config.isViewportVisible.bind(this.config);
    this.transitions.forEach((transition) => {
      createLabels({
        data: transition,
        rendererRegistry: this.rendererRegistry,
        isViewportVisible,
        labelsSave: labels,
        getLabelColor: (activated) => (activated ? baseActivatedColor : baseColor),
      });
    });
    return wrapLayerRender(this.playgroundContainer, h(Fragment, null, labels));
  }
}
