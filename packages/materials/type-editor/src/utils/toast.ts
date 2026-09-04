/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

export function toast(message: string, level: 'success' | 'warning' | 'error' = 'success'): void {
  if (typeof document === 'undefined') {
    return;
  }
  const el = document.createElement('div');
  el.className = `fg-type-toast fg-type-toast--${level}`;
  el.textContent = message;
  el.setAttribute('role', 'status');
  document.body.appendChild(el);
  window.setTimeout(() => el.remove(), 1800);
}
