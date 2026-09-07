/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import {
  EditorState,
  EditorStateConfigEntity,
  type PlaygroundInteractiveType,
  useConfigEntity,
  usePlayground,
} from '@flowgram-vue/core';
import { DisposableCollection } from '@flowgram-vue/utils';
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue';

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

export interface PlaygroundTools {
  /**
   * 缩放 zoom 大小比例
   */
  zoom: number;
  /**
   * 放大
   */
  zoomin: (easing?: boolean) => void;
  /**
   * 缩小
   */
  zoomout: (easing?: boolean) => void;
  /**
   * 设置缩放比例
   */
  updateZoom: (newZoom: number, easing?: boolean, easingDuration?: number) => void;
  /**
   * 当前的交互模式, 鼠标友好模式 和 触摸板模式
   */
  interactiveType: PlaygroundInteractiveType;
  /**
   * 切换交互模式
   */
  toggleIneractiveType: () => void;
}

export function usePlaygroundTools(props?: PlaygroundToolsPropsType): PlaygroundTools {
  const { maxZoom, minZoom } = props || {};
  const playground = usePlayground();
  const editorState = useConfigEntity(EditorStateConfigEntity, true);

  const zoom = ref(1);

  const handleZoomOut = (easing?: boolean) => {
    playground.config.zoomout(easing);
  };

  const handleZoomIn = (easing?: boolean) => {
    playground.config.zoomin(easing);
  };

  const handleUpdateZoom = (value: number, easing?: boolean, easingDuration?: number) => {
    playground.config.updateZoom(value, easing, easingDuration);
  };

  const handleToggleIneractiveType = () => {
    if (editorState.isMouseFriendlyMode()) {
      editorState.changeState(EditorState.STATE_SELECT.id);
    } else {
      editorState.changeState(EditorState.STATE_MOUSE_FRIENDLY_SELECT.id);
    }
  };

  const dispose = new DisposableCollection();
  dispose.push(playground.onZoom((z) => (zoom.value = z)));
  onBeforeUnmount(() => dispose.dispose());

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

  const interactiveType = computed<PlaygroundInteractiveType>(() =>
    editorState.isMouseFriendlyMode() ? 'MOUSE' : 'PAD'
  );

  return reactive({
    zoomin: handleZoomIn,
    zoomout: handleZoomOut,
    updateZoom: handleUpdateZoom,
    zoom,
    interactiveType,
    toggleIneractiveType: handleToggleIneractiveType,
  }) as PlaygroundTools;
}
