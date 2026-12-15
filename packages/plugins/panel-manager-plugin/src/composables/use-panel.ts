/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject, onBeforeUnmount, shallowRef, type ShallowRef } from 'vue';
import type { StoreApi } from 'zustand';
import { shallow } from 'zustand/shallow';

import { PanelEntity, PanelEntityState } from '../services/panel-factory';
import { PanelContextKey } from '../contexts';

export const usePanel = (): PanelEntity => {
  const panel = inject(PanelContextKey);
  if (!panel) {
    throw new Error('usePanel must be used within a PanelContext provider');
  }
  return panel;
};

export const usePanelStore = <T>(selector: (s: PanelEntityState) => T): ShallowRef<T> => {
  const panel = usePanel();
  const selected = shallowRef(selector(panel.store.getState()));
  const unsubscribe = (panel.store as StoreApi<PanelEntityState>).subscribe((state) => {
    const next = selector(state);
    if (!shallow(selected.value, next)) {
      selected.value = next;
    }
  });
  onBeforeUnmount(unsubscribe);
  return selected;
};
