/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount, ref } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import { TypeEditorService } from '../../../services';
import { useService } from '../../../contexts';

export const useActivePos = (): { x: number; y: number } => {
  const typeEditorService = useService<TypeEditorService<IJsonSchema>>(TypeEditorService);
  const activePos = ref(typeEditorService.activePos);
  const dispose = typeEditorService.onActivePosChange.event((v) => {
    activePos.value = v;
  });
  onBeforeUnmount(() => dispose.dispose());
  return activePos.value;
};
