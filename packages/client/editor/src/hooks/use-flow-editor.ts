/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { useService } from '@flowgram-vue/core';

import { FlowEditorClient } from '../clients';

export function useFlowEditor(): FlowEditorClient {
  return useService(FlowEditorClient);
}
