/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount, onMounted, ref } from 'vue';

export function useHover() {
  const elRef = ref<HTMLDivElement | null>(null);
  const hover = ref(false);

  const checkMouseOver = (event: MouseEvent) => {
    if (!elRef.value) {
      return;
    }
    const { left, top, right, bottom } = elRef.value.getBoundingClientRect();
    const isOver =
      event.clientX >= left &&
      event.clientX <= right &&
      event.clientY >= top &&
      event.clientY <= bottom;

    hover.value = isOver;
  };

  onMounted(() => {
    window.addEventListener('mousemove', checkMouseOver);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('mousemove', checkMouseOver);
  });

  return {
    hover,
    elRef,
  };
}
