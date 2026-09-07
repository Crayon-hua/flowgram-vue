/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject, onBeforeUnmount } from 'vue';

import { useObserve } from '@flowgram-vue/reactive';
import { useStartDragNode } from '@flowgram-vue/fixed-drag-plugin';
import {
  usePlayground,
  FlowNodeBaseType,
  FlowNodeEntity,
  FlowNodeRenderData,
  useService,
  type Disposable,
  PlaygroundEntityContextKey,
  type NodeFormProps,
  getNodeForm,
} from '@flowgram-vue/editor';

import { FlowOperationService } from '../types';

export interface NodeRenderReturnType {
  id: string;
  type: string | number;
  /**
   * 节点 data 数据
   */
  data: any;
  /**
   * 更新节点 data 数据
   */
  updateData: (newData: any) => void;
  /**
   * BlockOrderIcon节点，一般用于分支的第一个占位节点
   */
  isBlockOrderIcon: boolean;
  /**
   * BlockIcon 节点，一般用于带有分支的占位节点
   */
  isBlockIcon: boolean;
  /**
   * 当前节点 (如果是 icon 则会返回它的父节点)
   */
  node: FlowNodeEntity;
  /**
   * 是否在拖拽中
   */
  dragging: boolean;
  /**
   * 节点是否激活
   */
  activated: boolean;
  /**
   * 节点是否展开
   */
  expanded: boolean;
  /**
   * 触发拖拽
   * @param e
   */
  startDrag: (e: MouseEvent) => void;
  /**
   * 鼠标进入, 主要用于控制 activated 状态
   */
  onMouseEnter: (e: MouseEvent) => void;
  /**
   * 鼠标离开, 主要用于控制 activated 状态
   */
  onMouseLeave: (e: MouseEvent) => void;

  /**
   * 渲染表单，只有节点引擎开启才能使用
   */
  form: NodeFormProps<any> | undefined;

  /**
   * 获取节点的扩展数据
   */
  getExtInfo<T = any>(): T;

  /**
   * 更新节点的扩展数据
   * @param extInfo
   */
  updateExtInfo<T = any>(extInfo: T, fullUpdate?: boolean): void;

  /**
   * 展开/收起节点
   * @param expanded
   */
  toggleExpand(): void;

  /**
   * 删除节点
   */
  deleteNode: () => void;
  /**
   * 全局 readonly 状态
   */
  readonly: boolean;
}

/**
 * Provides methods related to node rendering
 * @param nodeFromProps
 */
export function useNodeRender(nodeFromProps?: FlowNodeEntity): NodeRenderReturnType {
  const renderNode =
    nodeFromProps || (inject(PlaygroundEntityContextKey, undefined) as FlowNodeEntity);
  const nodeCache = { current: undefined as FlowNodeEntity | undefined };
  const renderData = renderNode.getData<FlowNodeRenderData>(FlowNodeRenderData)!;
  const { startDrag: startDragOrigin, dragOffset } = useStartDragNode();
  const playground = usePlayground();
  const isBlockOrderIcon = renderNode.flowNodeType === FlowNodeBaseType.BLOCK_ORDER_ICON;
  const isBlockIcon = renderNode.flowNodeType === FlowNodeBaseType.BLOCK_ICON;
  const formValueDependRef = { current: false };
  formValueDependRef.current = false;
  const node =
    (isBlockOrderIcon || isBlockIcon ? renderNode.parent! : renderNode) || nodeCache.current!;
  nodeCache.current = node;
  const operationService = useService<FlowOperationService>(FlowOperationService);
  const deleteNode = () => {
    operationService.deleteNode(node);
  };

  const startDrag = (e: MouseEvent) => {
    startDragOrigin(
      e,
      { dragStartEntity: renderNode },
      { dragOffsetX: dragOffset.x, dragOffsetY: dragOffset.y }
    );
  };

  const onMouseEnter = (_e: MouseEvent) => {
    renderData.toggleMouseEnter();
  };

  const onMouseLeave = (_e: MouseEvent) => {
    renderData.toggleMouseLeave();
  };

  const toggleExpand = () => {
    renderData.toggleExpand();
  };

  const getExtInfo = () => node.getExtInfo() as any;
  const updateExtInfo = (data: any, fullUpdate?: boolean) => {
    node.updateExtInfo(data, fullUpdate);
  };
  const form = getNodeForm(node);
  const formState = useObserve<any>(form?.state);

  let extInfoDispose: Disposable | undefined;
  if (isBlockIcon || isBlockOrderIcon) {
    extInfoDispose = renderNode.parent!.onExtInfoChange(() => renderNode.renderData.fireChange());
  }
  const formValuesDispose = form?.onFormValuesChange(() => {
    if (formValueDependRef.current) {
      renderData.fireChange();
    }
  });
  onBeforeUnmount(() => {
    extInfoDispose?.dispose();
    formValuesDispose?.dispose();
  });

  const readonly = playground.config.readonly;

  return {
    id: node.id,
    type: node.flowNodeType,
    get data() {
      if (form) {
        formValueDependRef.current = true;
        return form.values;
      }
      return getExtInfo();
    },
    updateData(values: any) {
      if (form) {
        form.updateFormValues(values);
      } else {
        updateExtInfo(values, true);
      }
    },
    node,
    isBlockOrderIcon,
    isBlockIcon,
    get activated() {
      return renderData.activated;
    },
    readonly,
    get expanded() {
      return renderData.expanded;
    },
    get dragging() {
      return renderData.dragging;
    },
    startDrag,
    deleteNode,
    onMouseEnter,
    onMouseLeave,
    getExtInfo,
    updateExtInfo,
    toggleExpand,
    get form() {
      if (!form) return undefined;
      return {
        ...form,
        get values() {
          formValueDependRef.current = true;
          return form.values!;
        },
        get state() {
          return formState;
        },
      };
    },
  };
}
