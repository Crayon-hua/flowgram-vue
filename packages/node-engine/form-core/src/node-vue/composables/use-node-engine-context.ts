/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount } from 'vue';

import { useService, useRefresh } from '@flowgram-vue/core';

import { NodeEngineContext } from '../../node';

export function useNodeEngineContext(): NodeEngineContext {
  const refresh = useRefresh();
  const nodeEngineContext = useService<NodeEngineContext>(NodeEngineContext);

  const disposable = nodeEngineContext.onChange(() => {
    refresh();
  });

  onBeforeUnmount(() => {
    disposable.dispose();
  });

  return nodeEngineContext;
}
