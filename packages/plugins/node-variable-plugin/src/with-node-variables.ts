/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, isVNode, type Component } from 'vue';

import { NodeRenderHoc } from '@flowgram-vue/form-core';

import { PublicScopeProvider } from './components/public-scope-provider';

export const withNodeVariables: NodeRenderHoc = (Component) =>
  defineComponent({
    name: 'WithNodeVariables',
    setup(_props, { attrs }) {
      return () =>
        h(PublicScopeProvider, null, {
          default: () => {
            if (typeof Component === 'function') {
              const result = (Component as (props?: unknown) => unknown)(attrs);
              if (isVNode(result) || result == null) {
                return result;
              }
              return h(result as Component, attrs);
            }
            return h(Component as Component, attrs);
          },
        });
    },
  });
