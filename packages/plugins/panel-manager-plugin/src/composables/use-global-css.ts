/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount, onMounted } from 'vue';

interface UseGlobalCSSOptions {
  cssText: string;
  id: string;
  cleanup?: boolean;
}

export const useGlobalCSS = ({ cssText, id, cleanup }: UseGlobalCSSOptions) => {
  onMounted(() => {
    if (typeof document === 'undefined') return;

    if (document.getElementById(id)) return;

    const style = document.createElement('style');
    style.id = id;
    style.textContent = cssText;
    document.head.appendChild(style);
  });

  onBeforeUnmount(() => {
    const existing = document.getElementById(id);
    if (existing && cleanup) existing.remove();
  });
};
