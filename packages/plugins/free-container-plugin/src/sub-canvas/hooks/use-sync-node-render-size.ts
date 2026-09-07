/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { watch } from 'vue';

import { useCurrentEntity } from '@flowgram-vue/free-layout-core';

import { NodeSize } from './use-node-size';

export const useSyncNodeRenderSize = (nodeSize?: NodeSize) => {
  const node = useCurrentEntity();

  watch(
    () => [nodeSize?.width, nodeSize?.height],
    () => {
      if (!nodeSize) {
        return;
      }
      node.renderData.node.style.width = `${nodeSize.width}px`;
      node.renderData.node.style.height = `${nodeSize.height}px`;
    },
    { immediate: true, flush: 'post' }
  );
};
