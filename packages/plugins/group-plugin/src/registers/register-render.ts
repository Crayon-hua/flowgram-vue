/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';

import { FlowRendererRegistry } from '@flowgram-vue/renderer';
import { FlowNodeEntity } from '@flowgram-vue/document';

import { IGroupPluginRegister } from '../type';
import { GroupRenderer } from '../constant';
import { GroupRender } from '../components';

/** 注册渲染组件 */
export const registerRender: IGroupPluginRegister = (ctx, opts) => {
  const rendererRegistry = ctx.get<FlowRendererRegistry>(FlowRendererRegistry);
  const renderer = defineComponent({
    name: 'GroupNodeRenderer',
    props: {
      node: {
        type: Object as () => FlowNodeEntity,
        required: true,
      },
    },
    setup(props) {
      return () =>
        h(GroupRender, {
          groupNode: props.node,
          GroupNode: opts.components!.GroupNode,
          GroupBoxHeader: opts.components!.GroupBoxHeader,
        });
    },
  });
  rendererRegistry.registerVueComponent(GroupRenderer.GroupRender, renderer);
};
