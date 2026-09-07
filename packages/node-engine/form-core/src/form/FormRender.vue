<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { defineComponent, onBeforeUnmount, type PropType } from 'vue';

import { useRefresh } from '@flowgram-vue/utils';
import { FlowNodeEntity } from '@flowgram-vue/document';

import { FormModel } from './models';
import { FlowNodeFormData } from './flow-node-form-data';

function getFormModelFromNode(node: FlowNodeEntity) {
  return node.getData(FlowNodeFormData)?.getFormModel<FormModel>();
}

export default defineComponent({
  name: 'FormRender',
  props: {
    node: { type: Object as PropType<FlowNodeEntity>, required: true },
  },
  setup(props) {
    const refresh = useRefresh();
    const formModel = getFormModelFromNode(props.node);

    if (formModel) {
      const disposable = formModel.onInitialized(() => {
        refresh();
      });
      onBeforeUnmount(() => {
        disposable.dispose();
      });
    }

    return () => (formModel?.initialized ? formModel.render() : null);
  },
});
</script>
