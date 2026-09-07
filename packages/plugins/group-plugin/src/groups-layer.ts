/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { Fragment, h, type Component } from 'vue';
import { inject, injectable } from 'inversify';
import { FlowRendererRegistry } from '@flowgram-vue/renderer';
import {
  FlowDocument,
  FlowDocumentTransformerEntity,
  FlowGroupController,
  FlowGroupService,
  FlowNodeEntity,
  FlowNodeRenderData,
  FlowNodeTransformData,
} from '@flowgram-vue/document';
import { Layer, observeEntity, observeEntityDatas, PlaygroundContainerFactory } from '@flowgram-vue/core';
import { domUtils } from '@flowgram-vue/utils';

import { wrapLayerRender } from './layer-vue-provide';
import { GroupsLayerOptions, IGroupBox } from './type';
import { GroupRenderer } from './constant';
import { GroupBox } from './components';

@injectable()
export class GroupsLayer extends Layer<GroupsLayerOptions> {
  public readonly node: HTMLElement;

  @inject(FlowDocument) protected document: FlowDocument;

  @inject(FlowRendererRegistry)
  protected readonly rendererRegistry: FlowRendererRegistry;

  @inject(FlowGroupService)
  protected readonly groupService: FlowGroupService;

  @inject(PlaygroundContainerFactory)
  protected readonly playgroundContainer: PlaygroundContainerFactory;

  @observeEntity(FlowDocumentTransformerEntity)
  readonly documentTransformer: FlowDocumentTransformerEntity;

  @observeEntityDatas(FlowNodeEntity, FlowNodeRenderData) _renderStates: FlowNodeRenderData[];

  @observeEntityDatas(FlowNodeEntity, FlowNodeTransformData) _transforms: FlowNodeTransformData[];

  private readonly className = 'gedit-groups-layer';

  constructor() {
    super();
    this.node = domUtils.createDivWithClass(this.className);
    this.node.style.zIndex = '0';
  }

  /** 缩放 */
  public onZoom(scale: number): void {
    this.node!.style.transform = `scale(${scale})`;
  }

  public render() {
    if (this.documentTransformer.loading) return null;
    this.documentTransformer.refresh();

    return wrapLayerRender(this.playgroundContainer, this.renderGroups());
  }

  /** 渲染分组 */
  protected renderGroups() {
    const Box = (this.renderer || GroupBox) as Component;
    return h(
      Fragment,
      null,
      this.groups.map((group) =>
        h(Box, {
          key: group.groupNode.id,
          groupNode: group.groupNode,
          backgroundStyle: this.options.groupBoxStyle,
        })
      )
    );
  }

  /** 所有分组 */
  protected get groups(): FlowGroupController[] {
    return this.groupService.getAllGroups();
  }

  protected get renderer(): IGroupBox | undefined {
    return this.rendererRegistry.tryToGetRendererComponent(GroupRenderer.GroupBox)
      ?.renderer as IGroupBox | undefined;
  }
}
