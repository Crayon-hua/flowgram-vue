/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount, ref, type Ref } from 'vue';

import { useService } from '@flowgram-vue/core';
import { HistoryService } from '@flowgram-vue/history';

interface UndoRedo {
  canUndo: Ref<boolean>;
  canRedo: Ref<boolean>;
  undo: () => Promise<void>;
  redo: () => Promise<void>;
}

export function useUndoRedo(): UndoRedo {
  const historyService = useService<HistoryService>(HistoryService);
  const canUndo = ref(false);
  const canRedo = ref(false);

  const toDispose = historyService.undoRedoService.onChange(() => {
    canUndo.value = historyService.canUndo();
    canRedo.value = historyService.canRedo();
  });

  onBeforeUnmount(() => {
    toDispose.dispose();
  });

  return {
    canUndo,
    canRedo,
    undo: () => historyService.undo(),
    redo: () => historyService.redo(),
  };
}
