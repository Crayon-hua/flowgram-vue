/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount, ref } from 'vue';

import {
  useCurrentEntity,
  WorkflowNodeMeta,
  WorkflowNodePortsData,
} from '@flowgram-vue/free-layout-core';
import { FlowNodeTransformData } from '@flowgram-vue/document';

export interface NodeSize {
  width: number;
  height: number;
}

export const useNodeSize = (): NodeSize | undefined => {
  const node = useCurrentEntity();
  const nodeMeta = node.getNodeMeta<WorkflowNodeMeta>();
  const { size = { width: 300, height: 200 }, isContainer } = nodeMeta;

  const transform = node.getData<FlowNodeTransformData>(FlowNodeTransformData);
  const width = ref(size.width);
  const height = ref(size.height);

  const updatePorts = () => {
    const portsData = node.getData<WorkflowNodePortsData>(WorkflowNodePortsData);
    portsData.updateDynamicPorts();
  };

  const updateSize = () => {
    // 无子节点时
    if (node.blocks.length === 0) {
      width.value = size.width;
      height.value = size.height;
      return;
    }
    // 存在子节点时，只监听宽高变化
    width.value = transform.bounds.width;
    height.value = transform.bounds.height;
  };

  const dispose = transform.onDataChange(() => {
    updateSize();
    updatePorts();
  });

  updateSize();

  onBeforeUnmount(() => {
    dispose.dispose();
  });

  if (!isContainer) {
    return;
  }

  return {
    get width() {
      return width.value;
    },
    get height() {
      return height.value;
    },
  };
};
