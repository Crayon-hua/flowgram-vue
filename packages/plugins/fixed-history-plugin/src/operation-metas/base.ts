/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { FlowOperation, FlowOperationBaseService } from '@flowgram-vue/document';
import { PluginContext } from '@flowgram-vue/core';
import { OperationMeta } from '@flowgram-vue/history';

import { FixedHistoryOperationService } from '../services';

export const baseOperationMeta: Pick<OperationMeta, 'apply'> = {
  apply: (operation, ctx: PluginContext) => {
    const fixedHistoryOperationService = ctx.get(
      FlowOperationBaseService,
    ) as FixedHistoryOperationService;

    return fixedHistoryOperationService.originApply(operation as FlowOperation);
  },
};
