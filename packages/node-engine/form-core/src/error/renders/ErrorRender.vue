<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { defineComponent, onBeforeUnmount, type PropType } from 'vue';

import { FlowNodeEntity } from '@flowgram-vue/document';
import { PlaygroundContext, useRefresh, useService, PluginContext } from '@flowgram-vue/core';

import { FlowNodeErrorData } from '../flow-node-error-data';
import { MATERIAL_KEY, NodeManager } from '../../node';
import { defaultErrorRender } from './default-error-render';

export default defineComponent({
  name: 'ErrorRender',
  props: {
    node: { type: Object as PropType<FlowNodeEntity>, required: true },
    playgroundContext: { type: Object as PropType<PlaygroundContext>, required: true },
    clientContext: { type: Object as PropType<PluginContext>, required: true },
  },
  setup(props) {
    const refresh = useRefresh();
    const nodeErrorData = props.node.getData<FlowNodeErrorData>(FlowNodeErrorData);
    const nodeManager = useService<NodeManager>(NodeManager);
    const nodeErrorRender = nodeManager.getMaterialRender(MATERIAL_KEY.NODE_ERROR_RENDER);

    const disposable = nodeErrorData.onDataChange(() => {
      refresh();
    });
    onBeforeUnmount(() => {
      disposable.dispose();
    });

    return () => {
      const nodeError = nodeErrorData.getError();
      if (!nodeError) {
        return null;
      }
      if (!nodeErrorRender) {
        return defaultErrorRender({
          error: nodeError,
          context: {
            node: props.node,
            playgroundContext: props.playgroundContext,
            clientContext: props.clientContext,
          },
        });
      }
      return nodeErrorRender({
        error: nodeError,
        context: {
          node: props.node,
          playgroundContext: props.playgroundContext,
          clientContext: props.clientContext,
        },
      });
    };
  },
});
</script>
