/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, defineComponent, h } from 'vue';

import { FlowNodeVariableData, ScopeProvider } from '@flowgram-vue/variable-plugin';
import { useEntityFromContext } from '@flowgram-vue/core';

/**
 * PublicScopeProvider provides the public scope to its children via provide/inject.
 */
export const PublicScopeProvider = defineComponent({
  name: 'PublicScopeProvider',
  setup(_props, { slots }) {
    const node = useEntityFromContext();
    const publicScope = computed(() => node.getData(FlowNodeVariableData).public);

    return () => h(ScopeProvider, { scope: publicScope.value }, () => slots.default?.());
  },
});
