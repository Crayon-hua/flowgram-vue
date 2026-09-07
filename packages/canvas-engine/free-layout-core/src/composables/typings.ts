/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Ref } from 'vue';
import { type NodeFormProps } from '@flowgram-vue/node';
import { FlowNodeEntity } from '@flowgram-vue/document';

import { type WorkflowPortEntity } from '../entities';

export type NodePointerEvent = MouseEvent | TouchEvent;

export interface NodeRenderReturnType {
  id: string;
  type: string | number;
  /**
   * 当前节点
   */
  node: FlowNodeEntity;
  /**
   * 节点 data 数据
   */
  data: any;
  /**
   * 更新节点 data 数据
   */
  updateData: (newData: any) => void;
  /**
   * 节点选中
   */
  selected: boolean;
  /**
   * 节点激活
   */
  activated: boolean;
  /**
   * 节点展开
   */
  expanded: boolean;
  /**
   * 触发拖拽
   * @param e
   */
  startDrag: (e: NodePointerEvent) => void;
  /**
   * 当前节点的点位信息
   */
  ports: WorkflowPortEntity[];
  /**
   * 删除节点
   */
  deleteNode: () => void;
  /**
   * 选中节点
   * @param e
   */
  selectNode: (e: MouseEvent) => void;
  /**
   * 全局 readonly 状态
   */
  readonly: boolean;
  /**
   * 拖拽线条的目标 node id
   */
  linkingNodeId: string;
  /**
   * 节点 ref
   */
  nodeRef: Ref<HTMLDivElement | null>;
  /**
   * 节点 focus 事件
   */
  onFocus: () => void;
  /**
   * 节点 blur 事件
   */
  onBlur: () => void;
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
}
