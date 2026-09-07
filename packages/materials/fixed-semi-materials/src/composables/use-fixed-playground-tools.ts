/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import {
  EditorState,
  type PlaygroundInteractiveType,
  usePlayground,
  usePlaygroundContainer,
  useService,
} from '@flowgram-vue/core';
import {
  FlowDocument,
  FlowLayoutDefault,
  FlowNodeRenderData,
} from '@flowgram-vue/document';
import { HistoryService } from '@flowgram-vue/history';
import { DisposableCollection } from '@flowgram-vue/utils';
import { computed, onBeforeUnmount, reactive, ref } from 'vue';

export interface FixedPlaygroundTools {
  zoom: number;
  zoomin: (easing?: boolean) => void;
  zoomout: (easing?: boolean) => void;
  updateZoom: (newZoom: number, easing?: boolean, easingDuration?: number) => void;
  fitView: (easing?: boolean, easingDuration?: number, padding?: number) => Promise<void>;
  isVertical: boolean;
  changeLayout: (layout?: FlowLayoutDefault) => void;
  interactiveType: PlaygroundInteractiveType;
  setInteractiveType: (type: PlaygroundInteractiveType) => void;
  canRedo: boolean;
  canUndo: boolean;
  redo: () => void;
  undo: () => void;
}

export function useFixedPlaygroundTools(): FixedPlaygroundTools {
  const playground = usePlayground();
  const container = usePlaygroundContainer();
  const historyService = container?.isBound?.(HistoryService)
    ? container.get(HistoryService)
    : undefined;
  const doc = useService<FlowDocument>(FlowDocument);

  const zoom = ref(1);
  const layoutName = ref(doc.layout.name);
  const canUndo = ref(false);
  const canRedo = ref(false);

  const handleFitView = (easing?: boolean, easingDuration?: number, padding?: number) => {
    padding = padding || 30;
    return playground.config.fitView(doc.root.bounds, easing, padding, easingDuration);
  };

  const changeLayout = (newLayout?: FlowLayoutDefault) => {
    const allNodes = doc.getAllNodes();
    newLayout =
      newLayout ||
      (doc.layout.name === FlowLayoutDefault.HORIZONTAL_FIXED_LAYOUT
        ? FlowLayoutDefault.VERTICAL_FIXED_LAYOUT
        : FlowLayoutDefault.HORIZONTAL_FIXED_LAYOUT);
    allNodes.forEach((node) => {
      const renderData = node.getData(FlowNodeRenderData);
      renderData.node.classList.add('gedit-transition-ease');
    });
    setTimeout(() => {
      handleFitView();
    }, 10);
    setTimeout(() => {
      allNodes.forEach((node) => {
        const renderData = node.getData(FlowNodeRenderData);
        renderData.node.classList.remove('gedit-transition-ease');
      });
    }, 500);
    doc.setLayout(newLayout);
    layoutName.value = doc.layout.name;
  };

  const dispose = new DisposableCollection();
  dispose.push(playground.onZoom((z) => (zoom.value = z)));
  if (historyService) {
    dispose.push(
      historyService.undoRedoService.onChange(() => {
        canUndo.value = historyService.canUndo();
        canRedo.value = historyService.canRedo();
      })
    );
  }
  onBeforeUnmount(() => dispose.dispose());

  const interactiveType = computed<PlaygroundInteractiveType>(() =>
    playground.editorState.isMouseFriendlyMode() ? 'MOUSE' : 'PAD'
  );

  return reactive({
    zoomin: (easing?: boolean) => playground.config.zoomin(easing),
    zoomout: (easing?: boolean) => playground.config.zoomout(easing),
    updateZoom: (value: number, easing?: boolean, easingDuration?: number) =>
      playground.config.updateZoom(value, easing, easingDuration),
    zoom,
    fitView: handleFitView,
    isVertical: computed(() => layoutName.value === FlowLayoutDefault.VERTICAL_FIXED_LAYOUT),
    changeLayout,
    canRedo,
    canUndo,
    undo: () => historyService?.undo(),
    redo: () => historyService?.redo(),
    interactiveType,
    setInteractiveType: (type: PlaygroundInteractiveType) => {
      if (type === 'MOUSE') {
        playground.editorState.changeState(EditorState.STATE_MOUSE_FRIENDLY_SELECT.id);
      } else {
        playground.editorState.changeState(EditorState.STATE_SELECT.id);
      }
    },
  }) as FixedPlaygroundTools;
}
