/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { inject, type InjectionKey } from 'vue';

export const IsSidebarContext: InjectionKey<boolean> = Symbol('IsSidebarContext');

export function useIsSidebarContext() {
  return inject(IsSidebarContext, false);
}
