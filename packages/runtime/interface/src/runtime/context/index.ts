/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { IVariableStore } from '../variable';
import { IStatusCenter } from '../status';
import { IState } from '../state';
import { ISnapshotCenter } from '../snapshot';
import { IReporter } from '../reporter';
import { IMessageCenter } from '../message';
import { IIOCenter } from '../io-center';
import { IDocument } from '../document';
import { ICache } from '../cache';
import { InvokeParams } from '../base';

export interface ContextData {
  cache: ICache;
  variableStore: IVariableStore;
  state: IState;
  document: IDocument;
  ioCenter: IIOCenter;
  snapshotCenter: ISnapshotCenter;
  statusCenter: IStatusCenter;
  messageCenter: IMessageCenter;
  reporter: IReporter;
}

export interface IContext extends ContextData {
  id: string;
  init(params: InvokeParams): void;
  dispose(): void;
  sub(): IContext;
}
