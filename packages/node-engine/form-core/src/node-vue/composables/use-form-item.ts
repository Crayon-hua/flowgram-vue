/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount } from 'vue';

import { FlowNodeEntity } from '@flowgram-vue/document';
import { useEntityFromContext, useRefresh } from '@flowgram-vue/core';

import { FlowNodeFormData, FormModel, IFormItem } from '../../form';

export function useFormItem(path: string): IFormItem | undefined {
  const refresh = useRefresh();
  const node = useEntityFromContext<FlowNodeEntity>();
  const formData = node.getData<FlowNodeFormData>(FlowNodeFormData);
  const formItem = formData.getFormModel<FormModel>().getFormItemByPath(path);

  const disposable = formData.onDataChange(() => {
    refresh();
  });

  onBeforeUnmount(() => {
    disposable.dispose();
  });

  return formItem;
}
