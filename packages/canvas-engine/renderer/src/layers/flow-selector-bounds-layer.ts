/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, type Component, type VNode } from 'vue';
import { inject, injectable } from 'inversify';
import { domUtils } from '@flowgram-vue/utils';
import { Rectangle } from '@flowgram-vue/utils';
import { FlowNodeEntity, FlowNodeRenderData, FlowNodeTransformData } from '@flowgram-vue/document';
import {
  CommandRegistry,
  EditorState,
  EditorStateConfigEntity,
  Layer,
  LayerOptions,
  PlaygroundConfig,
  PlaygroundContainerFactory,
  observeEntity,
  observeEntityDatas,
} from '@flowgram-vue/core';

import { wrapLayerRender } from '../layer-vue-provide';
import { FlowRendererKey, FlowRendererRegistry } from '../flow-renderer-registry';
import { FlowSelectConfigEntity, SelectorBoxConfigEntity } from '../entities';

export interface SelectorBoxPopoverProps {
  bounds: Rectangle;
  config: PlaygroundConfig;
  flowSelectConfig: FlowSelectConfigEntity;
  commandRegistry: CommandRegistry;
  children?: VNode | VNode[];
}

export interface FlowSelectorBoundsLayerOptions extends LayerOptions {
  ignoreOneSelect?: boolean;
  ignoreChildrenLength?: boolean;
  boundsPadding?: number;
  disableBackground?: boolean;
  backgroundClassName?: string;
  foregroundClassName?: string;
  SelectorBoxPopover?: Component;
  CustomBoundsRenderer?: Component;
}

/**
 * 流程节点被框选后的边界区域渲染
 */
@injectable()
export class FlowSelectorBoundsLayer extends Layer<FlowSelectorBoundsLayerOptions> {
  @inject(FlowRendererRegistry) readonly rendererRegistry: FlowRendererRegistry;

  @inject(CommandRegistry) readonly commandRegistry: CommandRegistry;

  @inject(PlaygroundContainerFactory) readonly playgroundContainer: PlaygroundContainerFactory;

  @observeEntity(FlowSelectConfigEntity)
  protected flowSelectConfigEntity: FlowSelectConfigEntity;

  @observeEntity(EditorStateConfigEntity)
  protected editorStateConfig: EditorStateConfigEntity;

  @observeEntity(SelectorBoxConfigEntity)
  protected selectorBoxConfigEntity: SelectorBoxConfigEntity;

  /**
   * 需要监听节点的展开和收起状态，重新绘制边框
   */
  @observeEntityDatas(FlowNodeEntity, FlowNodeRenderData)
  renderStates: FlowNodeRenderData[];

  @observeEntityDatas(FlowNodeEntity, FlowNodeTransformData)
  _transforms: FlowNodeTransformData[];

  readonly node = domUtils.createDivWithClass('gedit-selector-bounds-layer');

  readonly selectBoundsBackground = domUtils.createDivWithClass('gedit-selector-bounds-background');

  onReady(): void {
    this.node!.style.zIndex = '20';
    const { firstChild } = this.pipelineNode;
    if (this.options.boundsPadding !== undefined) {
      this.flowSelectConfigEntity.boundsPadding = this.options.boundsPadding;
    }
    if (this.options.backgroundClassName) {
      this.selectBoundsBackground.classList.add(this.options.backgroundClassName);
    }
    const selectorBoundsLayer = domUtils.createDivWithClass(
      'gedit-selector-bounds-background-layer gedit-playground-layer'
    );
    selectorBoundsLayer.appendChild(this.selectBoundsBackground);
    this.pipelineNode.insertBefore(selectorBoundsLayer, firstChild);
  }

  onZoom(scale: number) {
    this.node!.style.transform = `scale(${scale})`;
    this.selectBoundsBackground.parentElement!.style.transform = `scale(${scale})`;
  }

  onViewportChange() {
    this.render();
  }

  isEnabled(): boolean {
    const currentState = this.editorStateConfig.getCurrentState();
    return currentState === EditorState.STATE_SELECT;
  }

  render() {
    const {
      ignoreOneSelect,
      ignoreChildrenLength,
      SelectorBoxPopover: SelectorBoxPopoverFromOpts,
      disableBackground,
      CustomBoundsRenderer,
    } = this.options;

    const bounds = this.flowSelectConfigEntity.getSelectedBounds();
    const selectedNodes = this.flowSelectConfigEntity.selectedNodes;

    const bg = this.selectBoundsBackground;
    const isDragging = !this.selectorBoxConfigEntity.isStart;

    if (
      bounds.width === 0 ||
      bounds.height === 0 ||
      (ignoreOneSelect &&
        selectedNodes.length === 1 &&
        (ignoreChildrenLength || (selectedNodes[0] as FlowNodeEntity).childrenLength <= 1))
    ) {
      domUtils.setStyle(bg, {
        display: 'none',
      });
      return null;
    }
    if (CustomBoundsRenderer) {
      return wrapLayerRender(
        this.playgroundContainer,
        h(CustomBoundsRenderer, {
          bounds,
          config: this.config,
          flowSelectConfig: this.flowSelectConfigEntity,
          commandRegistry: this.commandRegistry,
        })
      );
    }
    const style = {
      display: 'block',
      left: `${bounds.left}px`,
      top: `${bounds.top}px`,
      width: `${bounds.width}px`,
      height: `${bounds.height}px`,
    };
    if (!disableBackground) {
      domUtils.setStyle(bg, {
        display: 'block',
        left: bounds.left,
        top: bounds.top,
        width: bounds.width,
        height: bounds.height,
      });
    }
    let foregroundClassName = 'gedit-selector-bounds-foreground';
    if (this.options.foregroundClassName) {
      foregroundClassName += ` ${this.options.foregroundClassName}`;
    }
    const SelectorBoxPopover =
      SelectorBoxPopoverFromOpts ||
      this.rendererRegistry.tryToGetRendererComponent(FlowRendererKey.SELECTOR_BOX_POPOVER)
        ?.renderer;
    if (!isDragging || !SelectorBoxPopover) {
      return wrapLayerRender(
        this.playgroundContainer,
        h('div', { class: foregroundClassName, style })
      );
    }
    return wrapLayerRender(
      this.playgroundContainer,
      h(
        SelectorBoxPopover as Component,
        {
          bounds,
          config: this.config,
          flowSelectConfig: this.flowSelectConfigEntity,
          commandRegistry: this.commandRegistry,
        },
        () => h('div', { class: foregroundClassName, style })
      )
    );
  }
}
