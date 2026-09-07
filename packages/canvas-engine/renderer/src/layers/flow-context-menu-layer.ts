/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, type Component, type VNode } from 'vue';
import { inject, injectable } from 'inversify';
import { domUtils } from '@flowgram-vue/utils';
import {
  CommandRegistry,
  ContextMenuService,
  EditorState,
  EditorStateConfigEntity,
  Layer,
  observeEntity,
  PipelineLayerPriority,
  PlaygroundConfigEntity,
  PlaygroundContainerFactory,
  SelectionService,
} from '@flowgram-vue/core';

import { wrapLayerRender } from '../layer-vue-provide';
import {
  FlowRendererCommandCategory,
  FlowRendererKey,
  FlowRendererRegistry,
} from '../flow-renderer-registry';
import { SelectorBoxConfigEntity } from '../entities/selector-box-config-entity';
import { FlowSelectConfigEntity } from '../entities/flow-select-config-entity';

/**
 * 流程右键菜单
 */
@injectable()
export class FlowContextMenuLayer extends Layer {
  @inject(CommandRegistry) readonly commandRegistry: CommandRegistry;

  @inject(FlowRendererRegistry) readonly rendererRegistry: FlowRendererRegistry;

  @inject(ContextMenuService) readonly contextMenuService: ContextMenuService;

  @inject(PlaygroundContainerFactory) readonly playgroundContainer: PlaygroundContainerFactory;

  @observeEntity(FlowSelectConfigEntity) protected flowSelectConfigEntity: FlowSelectConfigEntity;

  @inject(SelectionService) readonly selectionService: SelectionService;

  @observeEntity(PlaygroundConfigEntity)
  protected playgroundConfigEntity: PlaygroundConfigEntity;

  @observeEntity(EditorStateConfigEntity)
  protected editorStateConfig: EditorStateConfigEntity;

  @observeEntity(SelectorBoxConfigEntity)
  protected selectorBoxConfigEntity: SelectorBoxConfigEntity;

  readonly node = domUtils.createDivWithClass('gedit-context-menu-layer');

  readonly nodeRef: { current: { setVisible: (v: boolean) => void } | null } = { current: null };

  isEnabled(): boolean {
    const currentState = this.editorStateConfig.getCurrentState();
    return (
      !this.config.disabled &&
      !this.config.readonly &&
      currentState === EditorState.STATE_SELECT &&
      !this.selectorBoxConfigEntity.disabled
    );
  }

  onReady(): void {
    this.node!.style.zIndex = '30';
    this.node!.style.display = 'block';
    this.toDispose.pushAll([
      this.listenPlaygroundEvent(
        'contextmenu',
        (e: MouseEvent): boolean | undefined => {
          if (!this.isEnabled()) return;
          this.contextMenuService.rightPanelVisible = true;
          const bounds = this.flowSelectConfigEntity.getSelectedBounds();
          if (bounds.width === 0 || bounds.height === 0) {
            return;
          }
          e.stopPropagation();
          e.preventDefault();

          this.nodeRef.current?.setVisible(true);
          const clientBounds = this.playgroundConfigEntity.getClientBounds();
          const dragBlockX = e.clientX - (this.pipelineNode.offsetLeft || 0) - clientBounds.x;
          const dragBlockY = e.clientY - (this.pipelineNode.offsetTop || 0) - clientBounds.y;
          this.node.style.left = `${dragBlockX}px`;
          this.node.style.top = `${dragBlockY}px`;
        },
        PipelineLayerPriority.BASE_LAYER
      ),
      this.listenPlaygroundEvent('mousedown', () => {
        this.nodeRef.current?.setVisible(false);
        this.contextMenuService.rightPanelVisible = false;
      }),
    ]);
  }

  onScroll() {
    this.nodeRef.current?.setVisible(false);
  }

  onZoom() {
    this.nodeRef.current?.setVisible(false);
  }

  /**
   * Destroy
   */
  dispose(): void {
    super.dispose();
  }

  /**
   * 渲染工具栏
   */
  renderCommandMenus(): VNode[] {
    return this.commandRegistry.commands
      .filter((cmd) => cmd.category === FlowRendererCommandCategory.SELECTOR_BOX)
      .map((cmd) => {
        const CommandRenderer = this.rendererRegistry.getRendererComponent(
          (cmd.icon as string) || cmd.id
        )?.renderer as Component;
        return h(CommandRenderer, {
          key: cmd.id,
          command: cmd,
          isContextMenu: true,
          disabled: !this.commandRegistry.isEnabled(cmd.id),
          onClick: (e: any) => this.commandRegistry.executeCommand(cmd.id, e),
        });
      })
      .filter((c) => c);
  }

  render() {
    const SelectorBoxPopover = this.rendererRegistry.getRendererComponent(
      FlowRendererKey.CONTEXT_MENU_POPOVER
    ).renderer as Component;
    return wrapLayerRender(
      this.playgroundContainer,
      h(SelectorBoxPopover, {
        ref: (inst: any) => {
          this.nodeRef.current = inst;
        },
        content: this.renderCommandMenus(),
      })
    );
  }
}
