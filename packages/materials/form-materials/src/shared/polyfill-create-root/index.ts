/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { createApp, type App, type VNode } from 'vue';

export interface IPolyfillRoot {
  render(children: VNode): void;
  unmount(): void;
}

let unstableCreateRoot = (dom: HTMLElement): IPolyfillRoot => {
  let app: App | null = null;
  return {
    render(children: VNode) {
      if (app) {
        app.unmount();
      }
      app = createApp({
        render: () => children,
      });
      app.mount(dom);
    },
    unmount() {
      app?.unmount();
      app = null;
    },
  };
};

export function polyfillCreateRoot(dom: HTMLElement): IPolyfillRoot {
  return unstableCreateRoot(dom);
}

export function unstableSetCreateRoot(createRoot: (dom: HTMLElement) => IPolyfillRoot) {
  unstableCreateRoot = createRoot;
}
