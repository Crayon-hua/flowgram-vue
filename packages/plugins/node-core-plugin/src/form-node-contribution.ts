/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { injectable } from 'inversify';
import { NodeContribution, NodeManager, PLUGIN_KEY } from '@flowgram-vue/form-core';

import { formPluginRender } from './form-render';

@injectable()
export class FormNodeContribution implements NodeContribution {
  onRegister(nodeManager: NodeManager) {
    nodeManager.registerPluginRender(PLUGIN_KEY.FORM, formPluginRender);
  }
}
