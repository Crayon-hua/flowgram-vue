/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, defineComponent, h } from 'vue';

import { FlowNodeVariableData, ScopeProvider } from '@flowgram-vue/variable-plugin';
import { useEntityFromContext } from '@flowgram-vue/core';

/**
 * PrivateScopeProvider provides the private scope to its children via provide/inject.
 */
export const PrivateScopeProvider = defineComponent({
  name: 'PrivateScopeProvider',
  setup(_props, { slots }) {
    const node = useEntityFromContext();
    const privateScope = computed(() => {
      const variableData: FlowNodeVariableData = node.getData(FlowNodeVariableData);
      if (!variableData.private) {
        variableData.initPrivate();
      }
      return variableData.private!;
    });

    return () => h(ScopeProvider, { scope: privateScope.value }, () => slots.default?.());
  },
});
