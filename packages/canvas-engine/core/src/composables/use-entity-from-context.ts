/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject, onBeforeUnmount } from 'vue';

import { Disposable } from '@flowgram-vue/utils';

import { PlaygroundEntityContextKey } from '../vue';
import { Entity, EntityManager } from '../common';
import { useRefresh } from './use-refresh';
import { usePlaygroundContainer } from './use-playground-container';

/**
 * 从上下 PlaygroundEntityContext 获取 entity 并监听变化(默认不监听)
 */
export function useEntityFromContext<T extends Entity>(listenChange = false): T {
  const entityManager = usePlaygroundContainer().get(EntityManager);
  const entity = inject(PlaygroundEntityContextKey) as T;
  if (!entity) {
    throw new Error('[useEntityFromContext] Unknown entity from "PlaygroundEntityContext"');
  }
  const refresh = useRefresh(entity.version);
  const dispose = listenChange
    ? entity.onEntityChange(() => refresh(entity.version))
    : Disposable.NULL;
  onBeforeUnmount(() => dispose.dispose());
  void entityManager;
  return entity;
}
