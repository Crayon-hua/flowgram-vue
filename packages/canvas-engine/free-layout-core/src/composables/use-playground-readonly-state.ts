/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount, type Ref, shallowRef } from 'vue';

import { usePlayground } from '@flowgram-vue/core';
import { type Disposable } from '@flowgram-vue/utils';

/**
 * 获取 readonly 状态。返回 Ref，listenChange 为 true 时订阅 playground 只读变化。
 */
export function usePlaygroundReadonlyState(listenChange?: boolean): Ref<boolean> {
  const playground = usePlayground();
  const readonly = shallowRef(playground.config.readonly);
  let dispose: Disposable | undefined;
  if (listenChange) {
    dispose = playground.config.onReadonlyOrDisabledChange(() => {
      readonly.value = playground.config.readonly;
    });
  }
  onBeforeUnmount(() => dispose?.dispose());
  return readonly;
}
