/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { IVariable, VOData } from '@flowgram-vue/runtime-interface';

import { uuid } from '../../../infrastructure/utils';

export namespace WorkflowRuntimeVariable {
  export const create = (params: VOData<IVariable>): IVariable => ({
    id: uuid(),
    ...params,
  });
}
