/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { WorkflowJSON } from '@flowgram-vue/free-layout-core';

import { WorkflowRuntimeModel } from './models';

export const main = async (json: WorkflowJSON) => {
  await WorkflowRuntimeModel.instance.run();
  return {
    timestamp: new Date().toISOString(),
    message: 'Server processing completed',
    input: json,
  };
};
