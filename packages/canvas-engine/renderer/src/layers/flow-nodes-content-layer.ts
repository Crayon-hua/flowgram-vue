/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, Fragment, h, onMounted, provide, Teleport, type Component } from 'vue';
import { inject, injectable } from 'inversify';
import { Cache, type CacheOriginItem, domUtils } from '@flowgram-vue/utils';
import {
  FlowDocument,
  FlowDocumentTransformerEntity,
  FlowNodeEntity,
  FlowNodeRenderData,
  FlowNodeTransformData,
} from '@flowgram-vue/document';
import {
  Layer,
  observeEntity,
  observeEntityDatas,
  PlaygroundContainerFactory,
  PlaygroundEntityContextKey,
} from '@flowgram-vue/core';

import { wrapLayerRender } from '../layer-vue-provide';
import { FlowRendererKey, FlowRendererRegistry } from '../flow-renderer-registry';

interface NodePortal extends CacheOriginItem {
  id: string;
  Portal: Component;
}

/**
 * 渲染节点内容
 */
@injectable()
export class FlowNodesContentLayer extends Layer {
  @inject(FlowDocument) readonly document: FlowDocument;

  @inject(FlowRendererRegistry) readonly rendererRegistry: FlowRendererRegistry;

  @inject(PlaygroundContainerFactory) readonly playgroundContainer: PlaygroundContainerFactory;

  @observeEntity(FlowDocumentTransformerEntity)
  readonly documentTransformer: FlowDocumentTransformerEntity;

  @observeEntityDatas(FlowNodeEntity, FlowNodeRenderData)
  _renderStates: FlowNodeRenderData[];

  get renderStatesVisible(): FlowNodeRenderData[] {
    return this.document.getRenderDatas<FlowNodeRenderData>(FlowNodeRenderData, false);
  }

  private renderMemoCache = new WeakMap<any, Component>();

  node = domUtils.createDivWithClass('gedit-flow-nodes-layer');

  getPortalRenderer(data: FlowNodeRenderData): Component {
    const meta = data.entity.getNodeMeta();
    const renderer = this.rendererRegistry.getRendererComponent(
      (meta.renderKey as FlowRendererKey) || FlowRendererKey.NODE_RENDER
    );
    const vueRenderer = renderer.renderer as Component;
    let memoCache = this.renderMemoCache.get(vueRenderer);
    if (!memoCache) {
      memoCache = vueRenderer;
      this.renderMemoCache.set(vueRenderer, memoCache);
    }
    return memoCache;
  }

  /**
   * 监听缩放，目前采用整体缩放
   * @param scale
   */
  onZoom(scale: number) {
    this.node!.style.transform = `scale(${scale})`;
  }

  dispose(): void {
    this.vuePortals.dispose();
    super.dispose();
  }

  protected vuePortals = Cache.create<NodePortal, FlowNodeRenderData>(
    (data?: FlowNodeRenderData) => {
      const { node, entity } = data!;
      const { config } = this;
      const PortalRenderer = this.getPortalRenderer(data!);

      const Portal = defineComponent({
        name: 'FlowNodePortal',
        setup() {
          provide(PlaygroundEntityContextKey, entity);
          onMounted(() => {
            if (!entity.getNodeMeta().autoResizeDisable && node.clientWidth && node.clientHeight) {
              const transform = entity.getData<FlowNodeTransformData>(FlowNodeTransformData);
              if (transform)
                transform.size = {
                  width: node.clientWidth,
                  height: node.clientHeight,
                };
            }
          });
          return () =>
            h(Teleport, { to: node }, [
              h(PortalRenderer, {
                node: entity,
                version: data?.version,
                activated: data?.activated,
                readonly: config.readonly,
                disabled: config.disabled,
              }),
            ]);
        },
      });

      return {
        id: node.id || entity.id,
        dispose: () => {
          // TODO, 删除逻辑由 node 去控制了
        },
        Portal,
      } as NodePortal;
    }
  );

  onReady() {
    this.node!.style.zIndex = '10';
  }

  /**
   * 监听readonly和 disabled 状态 并刷新layer, 并刷新节点
   */
  onReadonlyOrDisabledChange() {
    this.render();
  }

  getPortals(): NodePortal[] {
    return this.vuePortals.getMoreByItems(this.renderStatesVisible);
  }

  render() {
    if (this.documentTransformer.loading) return null;
    this.documentTransformer.refresh();

    return wrapLayerRender(
      this.playgroundContainer,
      h(
        Fragment,
        null,
        this.getPortals().map((portal) => h(portal.Portal, { key: portal.id }))
      )
    );
  }
}
