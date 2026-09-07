/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { delay } from '@flowgram-vue/free-layout-core';

export type IWaitNodeRender = () => Promise<void>;

export const waitNodeRender: IWaitNodeRender = async () => {
  await delay(20);
};
