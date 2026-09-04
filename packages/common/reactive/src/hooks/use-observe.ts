/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { getCurrentInstance, onBeforeUnmount, onBeforeUpdate, shallowRef } from 'vue';

import { createProxy } from '../utils/create-proxy';
import { Tracker } from '../core/tracker';

import Computation = Tracker.Computation;

export function useObserve<T extends Record<string, any>>(value: T | undefined): T {
  const instance = getCurrentInstance();
  const tick = shallowRef(0);
  const computationMap = new Map<string, Computation>();
  const refresh = () => {
    tick.value += 1;
    instance?.update();
  };
  const clear = () => {
    computationMap.forEach((comp) => comp.stop());
    computationMap.clear();
  };
  onBeforeUpdate(clear);
  onBeforeUnmount(clear);
  if (value === undefined) return {} as T;
  return createProxy(value, {
    get(_target, key: string) {
      void tick.value;
      let computation = computationMap.get(key);
      if (!computation) {
        computation = new Tracker.Computation((c) => {
          if (!c.firstRun) {
            refresh();
            return;
          }
          return value[key];
        });
        computationMap.set(key, computation);
      }
      return value[key];
    },
  });
}
