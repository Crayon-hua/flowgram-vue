/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { FormModel } from '@flowgram-vue/form';
import { FlowDocumentContainerModule } from '@flowgram-vue/document';
import { loadPlugins, Playground, PlaygroundMockTools } from '@flowgram-vue/core';
import { createHistoryPlugin, HistoryService } from '@flowgram-vue/history';

import { attachFormValuesChange } from '../src/utils';
import { createHistoryNodePlugin } from '../src';

export const createContainer = () => {
  const container = PlaygroundMockTools.createContainer([FlowDocumentContainerModule]);

  const formModel = new FormModel();

  const playground = container.get(Playground);

  loadPlugins([createHistoryPlugin({ enable: true }), createHistoryNodePlugin({})], container);
  playground.init();

  const historyService = container.get(HistoryService);
  historyService.context.source = container;

  attachFormValuesChange(formModel as any, { id: 1 } as any, historyService);

  return {
    formModel,
    container,
    historyService,
  };
};
