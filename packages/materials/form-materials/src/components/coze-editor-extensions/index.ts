/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { createInjectMaterial } from '@/shared';

import VariableTree from './extensions/variable-tree.vue';
import VariableTagInject from './extensions/variable-tag.vue';
import InputsTree from './extensions/inputs-tree.vue';

export const EditorVariableTree = createInjectMaterial(VariableTree, {
  renderKey: 'EditorVariableTree',
});

export const EditorVariableTagInject = createInjectMaterial(VariableTagInject, {
  renderKey: 'EditorVariableTagInject',
});

export const EditorInputsTree = createInjectMaterial(InputsTree, {
  renderKey: 'EditorInputsTree',
});
