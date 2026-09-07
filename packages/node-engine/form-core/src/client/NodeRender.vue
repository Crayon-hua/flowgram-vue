<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { defineComponent, h, onBeforeUnmount, provide, type PropType } from 'vue';

import { PlaygroundContext, useRefresh, useService, PluginContext } from '@flowgram-vue/core';
import type { FlowNodeEntity } from '@flowgram-vue/document';

import { NodeEngineVueContextKey } from '../node-vue/context/node-engine-vue-context';
import { useNodeEngineContext } from '../node-vue';
import { NodeManager } from '../node/node-manager';
import { PLUGIN_KEY } from '../node/core-plugins';
import { MATERIAL_KEY } from '../node';
import { getFormModel, isNodeFormReady } from '../form';
import { FlowNodeErrorData } from '../error/flow-node-error-data';
import { getNodeError } from '../error';

export default defineComponent({
  name: 'NodeRender',
  props: {
    node: { type: Object as PropType<FlowNodeEntity>, required: true },
  },
  setup(props) {
    const refresh = useRefresh();
    const playgroundContext = useService<PlaygroundContext>(PlaygroundContext);
    const clientContext = useService<PluginContext>(PluginContext);
    const nodeManager = useService<NodeManager>(NodeManager);
    const nodeEngineContext = useNodeEngineContext();

    const nodeFormRender = nodeManager.getPluginRender(PLUGIN_KEY.FORM);
    const nodeErrorRender = nodeManager.getPluginRender(PLUGIN_KEY.ERROR);
    const nodePlaceholderRender = nodeManager.getMaterialRender(
      MATERIAL_KEY.NODE_PLACEHOLDER_RENDER
    );

    const nodeErrorData = props.node.getData<FlowNodeErrorData>(FlowNodeErrorData);
    const formModel = getFormModel(props.node);

    const errorDisposable = nodeErrorData.onDataChange(() => {
      refresh();
    });
    const formDisposable = formModel.onInitialized(() => {
      refresh();
    });
    onBeforeUnmount(() => {
      errorDisposable.dispose();
      formDisposable.dispose();
    });

    provide(NodeEngineVueContextKey, nodeEngineContext.json);

    return () => {
      const isNodeError = !!getNodeError(props.node);
      const isFormReady = isNodeFormReady(props.node);

      const renderContent = () => {
        if (isNodeError) {
          return nodeErrorRender!({ node: props.node, playgroundContext, clientContext });
        }
        if (!formModel.formMeta) {
          return null;
        }
        if (isFormReady) {
          return nodeFormRender!({ node: props.node, playgroundContext, clientContext });
        }
        return nodePlaceholderRender?.({ node: props.node, playgroundContext }) || null;
      };

      const Wrapped = nodeManager.nodeRenderHoc(renderContent);
      return typeof Wrapped === 'function' ? (Wrapped as () => any)() : h(Wrapped as any);
    };
  },
});
</script>
