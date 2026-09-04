/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { useIsSidebarContext } from '../context/sidebar-context';

export function useIsSidebar() {
  return useIsSidebarContext();
}
