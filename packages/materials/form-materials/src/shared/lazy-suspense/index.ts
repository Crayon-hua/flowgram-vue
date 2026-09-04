/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineAsyncComponent, h, type AsyncComponentLoader, type Component } from 'vue';

export function withSuspense<T extends Component>(Component: T, _fallback?: Component): T {
  return Component;
}

export function lazySuspense(loader: AsyncComponentLoader, fallback?: Component) {
  return defineAsyncComponent({
    loader,
    loadingComponent: fallback || {
      name: 'FgSkeleton',
      render: () => h('div', { class: 'fg-skeleton' }),
    },
  });
}
