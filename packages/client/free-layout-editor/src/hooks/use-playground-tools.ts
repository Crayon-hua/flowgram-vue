/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

/* eslint-disable no-cond-assign */
import { onBeforeUnmount, reactive, ref, watch } from 'vue';

import { type Disposable } from '@flowgram-vue/utils';
import {
  EditorCursorState,
  InteractiveType,
  LineRenderType,
  WorkflowDocument,
  fitView,
  usePlayground,
  useService,
} from '@flowgram-vue/free-layout-core';
import { EditorState } from '@flowgram-vue/editor';

import { useAutoLayout } from './use-auto-layout';
import { FreeLayoutPluginTools } from '../preset';

interface SetCursorStateCallbackEvent {
  isPressingSpaceBar: boolean;
  cursorState: EditorCursorState;
}
type SetCursorStateCallback = (e: SetCursorStateCallbackEvent) => EditorCursorState | undefined;

export interface PlaygroundTools {
  zoomin: (easing?: boolean) => void;
  zoomout: (easing?: boolean) => void;
  fitView: (easing?: boolean) => void;
  /**
   * Auto layout tool - 自动布局工具
   * https://flowgram.ai/guide/plugin/free-auto-layout-plugin.html
   */
  autoLayout: FreeLayoutPluginTools['autoLayout'];
  /**
   * 切换线条
   */
  switchLineType: (lineType?: LineRenderType) => LineRenderType;
  lineType: LineRenderType;
  zoom: number;
  cursorState: EditorCursorState;
  setCursorState: (stateId: EditorCursorState | SetCursorStateCallback) => void;

  /** 交互模式：鼠标 or 触控板 */
  interactiveType: InteractiveType;
  setInteractiveType: (type: InteractiveType) => void;

  /** 设置鼠标缩放 delta */
  setMouseScrollDelta: (mouseScrollDelta: number | ((zoom: number) => number)) => void;
}

export interface PlaygroundToolsPropsType {
  /**
   * 最大缩放比，默认 2
   */
  maxZoom?: number;
  /**
   * 最小缩放比，默认 0.25
   */
  minZoom?: number;
}

export function usePlaygroundTools(props?: PlaygroundToolsPropsType): PlaygroundTools {
  const { maxZoom, minZoom } = props || {};
  const playground = usePlayground();
  const doc = useService<WorkflowDocument>(WorkflowDocument);

  const zoom = ref(1);
  const lineType = ref(doc.linesManager.lineType);
  const cursorState = ref<EditorCursorState>(EditorCursorState.SELECT);
  const interactiveType = ref<InteractiveType>(InteractiveType.PAD);

  const handleZoomOut = (easing?: boolean) => {
    playground?.config.zoomout(easing);
  };

  const handleZoomIn = (easing?: boolean) => {
    playground?.config.zoomin(easing);
  };

  const handleLineTypeChange = (nextLineType?: LineRenderType) => {
    const newLineType = doc.linesManager.switchLineType(nextLineType);
    lineType.value = newLineType;
    return newLineType;
  };

  const handleFitView = (easing?: boolean) => {
    fitView(doc, playground.config, easing);
  };

  const handleAutoLayout = useAutoLayout();

  const zoomDispose: Disposable = playground.onZoom((z) => {
    zoom.value = z;
  });
  const stateDispose = playground.editorState.onStateChange((e) => {
    cursorState.value =
      e.state === EditorState.STATE_GRAB || e.state === EditorState.STATE_MOUSE_FRIENDLY_SELECT
        ? EditorCursorState.GRAB
        : EditorCursorState.SELECT;
    interactiveType.value =
      e.state === EditorState.STATE_MOUSE_FRIENDLY_SELECT
        ? InteractiveType.MOUSE
        : InteractiveType.PAD;
  });
  onBeforeUnmount(() => {
    zoomDispose.dispose();
    stateDispose.dispose();
  });

  function handleUpdateCursorState(stateId: EditorCursorState | SetCursorStateCallback) {
    let finalStateId: EditorCursorState | undefined;

    if (typeof stateId === 'function') {
      finalStateId = stateId({
        isPressingSpaceBar: playground.editorState.isPressingSpaceBar,
        cursorState: cursorState.value,
      });
    } else {
      finalStateId = stateId;
    }

    if (typeof finalStateId === 'undefined') {
      return;
    }

    if (finalStateId === EditorCursorState.GRAB) {
      playground.editorState.changeState(EditorState.STATE_GRAB.id);
      cursorState.value = finalStateId;
    } else if ((finalStateId = EditorCursorState.SELECT)) {
      playground.editorState.changeState(EditorState.STATE_SELECT.id);
      cursorState.value = finalStateId;
    }
  }

  function handleUpdateInteractiveType(nextType: InteractiveType) {
    if (nextType === InteractiveType.MOUSE) {
      playground.editorState.changeState(EditorState.STATE_MOUSE_FRIENDLY_SELECT.id);
      cursorState.value = EditorCursorState.GRAB;
    } else if (nextType === InteractiveType.PAD) {
      playground.editorState.changeState(EditorState.STATE_SELECT.id);
      cursorState.value = EditorCursorState.SELECT;
    }
    interactiveType.value = nextType;
  }

  function handleUpdateMouseScrollDelta(delta: number | ((zoom: number) => number)) {
    playground.config.updateConfig({
      mouseScrollDelta: delta,
    });
  }

  watch(
    () => [maxZoom, minZoom],
    () => {
      const config = playground.config.config;
      playground.config.updateConfig({
        maxZoom: maxZoom !== undefined ? maxZoom : config.maxZoom,
        minZoom: minZoom !== undefined ? minZoom : config.minZoom,
      });
    },
    { immediate: true }
  );

  return reactive({
    zoomin: handleZoomIn,
    zoomout: handleZoomOut,
    fitView: handleFitView,
    autoLayout: handleAutoLayout,
    switchLineType: handleLineTypeChange,
    zoom,
    lineType,
    cursorState,
    setCursorState: handleUpdateCursorState,
    interactiveType,
    setInteractiveType: handleUpdateInteractiveType,
    setMouseScrollDelta: handleUpdateMouseScrollDelta,
  }) as PlaygroundTools;
}
