/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { onBeforeUnmount, onMounted, ref } from 'vue';

export function useState<T>(init: T | (() => T)) {
  const r = ref(typeof init === 'function' ? (init as () => T)() : init);
  const set = (v: T | ((p: T) => T)) => {
    r.value = typeof v === 'function' ? (v as (p: T) => T)(r.value as T) : v;
  };
  return [r, set] as const;
}

export function useCallback<T extends (...args: never[]) => unknown>(fn: T): T {
  return fn;
}

export function useMemo<T>(fn: () => T): T {
  return fn();
}

export function useEffect(fn: () => void | (() => void)): void {
  let dispose: void | (() => void);
  onMounted(() => {
    dispose = fn();
  });
  onBeforeUnmount(() => {
    if (typeof dispose === 'function') {
      dispose();
    }
  });
}
