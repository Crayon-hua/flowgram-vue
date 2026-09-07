<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { defineComponent, onBeforeUnmount, type PropType } from 'vue';

import { FlowNodeFormData, FormModel } from '@flowgram-vue/form-core';
import { FlowNodeEntity } from '@flowgram-vue/document';
import { useRefresh } from '@flowgram-vue/core';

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
