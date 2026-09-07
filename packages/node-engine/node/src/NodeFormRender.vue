<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { defineComponent, h, type PropType } from 'vue';

import { Form } from '@flowgram-vue/form';

import { FormModelV2 } from './form-model-v2';

export default defineComponent({
  name: 'NodeFormRender',
  props: {
    formModel: { type: Object as PropType<FormModelV2>, required: true },
  },
  setup(props) {
    return () => {
      if (!props.formModel?.formControl) {
        return null;
      }
      return h(
        Form as any,
        {
          control: props.formModel.formControl,
          keepModelOnUnMount: true,
        },
        {
          default: props.formModel.formMeta.render,
        }
      );
    };
  },
});
</script>
