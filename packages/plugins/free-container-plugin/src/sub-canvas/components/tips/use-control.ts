/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount, ref } from 'vue';

import { useCurrentEntity } from '@flowgram-vue/free-layout-core';
import { useService } from '@flowgram-vue/core';

import { NodeIntoContainerService, NodeIntoContainerType } from '../../../node-into-container';
import { TipsGlobalStore } from './global-store';

export const useControlTips = () => {
  const node = useCurrentEntity();
  const visible = ref(false);
  const globalStore = TipsGlobalStore.instance;

  const nodeIntoContainerService = useService<NodeIntoContainerService>(NodeIntoContainerService);

  const show = () => {
    if (globalStore.isClosed()) {
      return;
    }
    visible.value = true;
  };

  const close = () => {
    globalStore.close();
    visible.value = false;
  };

  const closeForever = () => {
    globalStore.closeForever();
    close();
  };

  const inDisposer = nodeIntoContainerService.on((e) => {
    if (e.type !== NodeIntoContainerType.In) {
      return;
    }
    if (e.targetContainer === node) {
      show();
    }
  });
  const outDisposer = nodeIntoContainerService.on((e) => {
    if (e.type !== NodeIntoContainerType.Out) {
      return;
    }
    if (e.sourceContainer === node && !node.blocks.length) {
      visible.value = false;
    }
  });

  onBeforeUnmount(() => {
    inDisposer.dispose();
    outDisposer.dispose();
  });

  return {
    visible,
    close,
    closeForever,
  };
};
