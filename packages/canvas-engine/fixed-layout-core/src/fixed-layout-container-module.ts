/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { ContainerModule } from 'inversify';
import { FlowRendererContribution } from '@flowgram-vue/renderer';
import { FlowDocumentContribution } from '@flowgram-vue/document';
import { PlaygroundContribution } from '@flowgram-vue/core';
import { bindContributions } from '@flowgram-vue/utils';

import { FlowRegisters } from './flow-registers';

export const FixedLayoutContainerModule = new ContainerModule(bind => {
  bindContributions(bind, FlowRegisters, [
    FlowDocumentContribution,
    FlowRendererContribution,
    PlaygroundContribution,
  ]);
});
