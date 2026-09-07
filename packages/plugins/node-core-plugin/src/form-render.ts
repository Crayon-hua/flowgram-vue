/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';

import type { NodeContext } from '@flowgram-vue/form-core';

import FormRenderVue from './FormRender.vue';

export { default as FormRender } from './FormRender.vue';

export const formPluginRender = (props: NodeContext) => h(FormRenderVue, { node: props.node });
