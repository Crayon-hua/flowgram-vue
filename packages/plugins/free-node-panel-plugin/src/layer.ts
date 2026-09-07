/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, Fragment, h, provide, type Component, type VNodeChild } from 'vue';
import { inject } from 'inversify';
import { domUtils } from '@flowgram-vue/utils';
import { nanoid } from '@flowgram-vue/free-layout-core';
import {
  Layer,
  Playground,
  PlaygroundContainerFactory,
  PlaygroundVueContainerKey,
  PlaygroundVueRefKey,
} from '@flowgram-vue/core';

import type {
  CallNodePanelParams,
  NodePanelLayerOptions,
  NodePanelRenderProps,
  NodePanelResult,
} from './type';
import { WorkflowNodePanelService } from './service';

function wrapLayerRender(factory: PlaygroundContainerFactory, children: VNodeChild) {
  return h(
    defineComponent({
      name: 'LayerVueProvide',
      setup() {
        provide(PlaygroundVueContainerKey, factory as any);
        try {
          provide(PlaygroundVueRefKey, factory.get(Playground));
        } catch {
          // 测试容器可能未绑定 Playground
        }
        return () => children;
      },
    })
  );
}

export class WorkflowNodePanelLayer extends Layer<NodePanelLayerOptions> {
  public static type = 'WorkflowNodePanelLayer';

  @inject(WorkflowNodePanelService) private service: WorkflowNodePanelService;

  @inject(PlaygroundContainerFactory) private playgroundContainer: PlaygroundContainerFactory;

  public node: HTMLDivElement;

  private renderList: Map<string, NodePanelRenderProps>;

  constructor() {
    super();
    this.node = domUtils.createDivWithClass('gedit-playground-layer gedit-node-panel-layer');
    this.node.style.zIndex = '9999';
    this.renderList = new Map();
  }

  public onReady(): void {
    this.service.setCallNodePanel(this.call.bind(this));
  }

  public onZoom(zoom: number): void {
    this.node.style.transform = `scale(${zoom})`;
  }

  public render() {
    const NodePanelRender = this.options.renderer as Component;
    return wrapLayerRender(
      this.playgroundContainer,
      h(
        Fragment,
        null,
        Array.from(this.renderList.keys()).map((taskId) => {
          const renderProps = this.renderList.get(taskId)!;
          return h(NodePanelRender, { key: taskId, ...renderProps });
        })
      )
    );
  }

  private async call(params: CallNodePanelParams): Promise<void> {
    const taskId = nanoid();
    const { onSelect, onClose, enableMultiAdd = false, panelProps = {} } = params;
    return new Promise((resolve) => {
      const unmount = () => {
        // 清理挂载的组件
        this.renderList.delete(taskId);
        this.render();
        resolve();
      };
      const handleClose = () => {
        unmount();
        onClose();
      };
      const handleSelect = (params?: NodePanelResult) => {
        onSelect(params);
        if (!enableMultiAdd) {
          unmount();
        }
      };
      const renderProps: NodePanelRenderProps = {
        ...params,
        panelProps,
        onSelect: handleSelect,
        onClose: handleClose,
      };
      this.renderList.set(taskId, renderProps);
      this.render();
    });
  }
}
