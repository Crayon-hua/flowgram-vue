/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject, injectable } from 'inversify';
import { FlowOperation, FlowOperationBaseServiceImpl } from '@flowgram-vue/document';
import { HistoryService } from '@flowgram-vue/history';

@injectable()
export class FixedHistoryOperationService extends FlowOperationBaseServiceImpl {
  @inject(HistoryService) historyService: HistoryService;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  apply(operation: FlowOperation): any {
    return this.historyService.pushOperation(operation);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  originApply(operation: FlowOperation): any {
    return super.apply(operation);
  }

  transact(transaction: () => void): void {
    this.historyService.transact(transaction);
  }
}
