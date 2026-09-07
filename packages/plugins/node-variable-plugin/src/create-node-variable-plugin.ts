/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

// import { FormManager } from '@flowgram-vue/form-core';
import { NodeManager } from '@flowgram-vue/form-core';
import { definePluginCreator } from '@flowgram-vue/core';

import { withNodeVariables } from './with-node-variables';

// import { withNodeVariables } from './with-node-variables';

export const createNodeVariablePlugin = definePluginCreator({
  onInit(ctx) {
    const nodeManager = ctx.get<NodeManager>(NodeManager);
    nodeManager.registerNodeRenderHoc(withNodeVariables);
  },
});
