/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';

import { NodePluginRender } from '../../node';
import ErrorRender from './ErrorRender.vue';

export { default as ErrorRender } from './ErrorRender.vue';
export { defaultErrorRender } from './default-error-render';

export const errorPluginRender: NodePluginRender = (props) =>
  h(ErrorRender, {
    node: props.node,
    playgroundContext: props.playgroundContext,
    clientContext: props.clientContext,
  });
