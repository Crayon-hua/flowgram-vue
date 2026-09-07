/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject, onBeforeUnmount, ref } from 'vue';

import { useObserve } from '@flowgram-vue/reactive';
import { getNodeForm } from '@flowgram-vue/node';
import { FlowNodeRenderData } from '@flowgram-vue/document';
import {
  MouseTouchEvent,
  PlaygroundEntityContextKey,
  useListenEvents,
  useRefresh,
  useService,
} from '@flowgram-vue/core';

import { WorkflowDragService, WorkflowSelectService } from '../service';
import { type WorkflowNodeEntity } from '../entities';
import { usePlaygroundReadonlyState } from './use-playground-readonly-state';
import { type NodePointerEvent, type NodeRenderReturnType } from './typings';

function checkTargetDraggable(el: any): boolean {
  return (
    el &&
    el.tagName !== 'INPUT' &&
    el.tagName !== 'TEXTAREA' &&
    !el.closest('.flow-canvas-not-draggable')
  );
}
/**
 * - 下面的 firefox 为了修复一个 bug
 * - firefox 下 draggable 属性会影响节点 input 内容 focus：https://jsfiddle.net/Aydar/ztsvbyep/3/
 * - 该 bug 在 firefox 浏览器上存在了很久，需要作兼容：https://bugzilla.mozilla.org/show_bug.cgi?id=739071
 */
const isFirefox = typeof navigator !== 'undefined' && navigator?.userAgent?.includes?.('Firefox');

export function useNodeRender(nodeFromProps?: WorkflowNodeEntity): NodeRenderReturnType {
  const node =
    nodeFromProps || (inject(PlaygroundEntityContextKey, undefined) as WorkflowNodeEntity);
  const renderData = node.getData(FlowNodeRenderData)!;
  const portsData = node.ports!;
  const readonly = usePlaygroundReadonlyState();
  const dragService = useService<WorkflowDragService>(WorkflowDragService);
  const selectionService = useService<WorkflowSelectService>(WorkflowSelectService);
  const isDragging = { current: false };
  const formValueDependRef = { current: false };
  const refresh = useRefresh();
  const nodeRef = ref<HTMLDivElement | null>(null);
  const linkingNodeId = ref('');

  const lineDragDisposable = dragService.onDragLineEventChange(({ type, onDragNodeId }) => {
    if (type === 'onDrag') {
      linkingNodeId.value = onDragNodeId || '';
    } else {
      linkingNodeId.value = '';
    }
  });

  const startDrag = (e: NodePointerEvent) => {
    MouseTouchEvent.preventDefault(e);
    if (!selectionService.isSelected(node.id)) {
      selectNode(e as MouseEvent);
    }
    if (!MouseTouchEvent.isTouchEvent(e)) {
      // 输入框不能拖拽
      if (!checkTargetDraggable(e.target) || !checkTargetDraggable(document.activeElement)) {
        return;
      }
    }
    isDragging.current = true;
    // 拖拽选中的节点
    dragService.startDragSelectedNodes(e)?.finally(() =>
      setTimeout(() => {
        isDragging.current = false;
      })
    );
  };
  /**
   * 单选节点
   */
  const selectNode = (e: MouseEvent) => {
    // 触发了拖拽就不要再触发单选
    if (isDragging.current) {
      return;
    }
    // 追加选择
    if (e.shiftKey) {
      selectionService.toggleSelect(node);
    } else {
      selectionService.selectNode(node);
    }
    if (e.target) {
      (e.target as HTMLDivElement).focus();
    }
  };
  const deleteNode = () => node.dispose();
  // 监听端口变化
  useListenEvents(portsData.onDataChange);

  const onFocus = () => {
    if (isFirefox) {
      nodeRef.value?.setAttribute('draggable', 'false');
    }
  };
  const onBlur = () => {
    if (isFirefox) {
      nodeRef.value?.setAttribute('draggable', 'true');
    }
  };
  const getExtInfo = () => node.getExtInfo() as any;
  const updateExtInfo = (data: any, fullUpdate?: boolean) => {
    node.updateExtInfo(data, fullUpdate);
  };
  const form = getNodeForm(node);
  // Listen FormState change
  const formState = useObserve<any>(form?.state);
  const toggleExpand = () => {
    renderData.toggleExpand();
  };
  const formValuesDisposable = form?.onFormValuesChange(() => {
    if (formValueDependRef.current) {
      refresh();
    }
  });

  onBeforeUnmount(() => {
    lineDragDisposable.dispose();
    formValuesDisposable?.dispose();
  });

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
    get selected() {
      return selectionService.isSelected(node.id);
    },
    get activated() {
      return selectionService.isActivated(node.id);
    },
    get expanded() {
      return renderData.expanded;
    },
    startDrag,
    get ports() {
      return portsData.allPorts;
    },
    deleteNode,
    selectNode,
    get readonly() {
      return readonly.value;
    },
    get linkingNodeId() {
      return linkingNodeId.value;
    },
    nodeRef,
    onFocus,
    onBlur,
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
