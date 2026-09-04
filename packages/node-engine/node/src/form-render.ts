/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';

import { FormModelV2 } from './form-model-v2';
import NodeFormRender from './NodeFormRender.vue';

export function renderForm(formModel: FormModelV2) {
  return h(NodeFormRender, { formModel });
}
