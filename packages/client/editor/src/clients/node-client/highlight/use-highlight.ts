/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { ref, type Ref } from 'vue';
import { FormModel, type FormItemDomRef } from '@flowgram-vue/form-core';

interface HighlightProps {
  form: FormModel;
  path: string;
}

export function useHighlight(props: HighlightProps): Ref<HTMLElement | null> | null {
  const elRef = ref<HTMLElement | null>(null);
  const { form, path } = props;
  const formItem = form.getFormItemByPath(path);
  if (!formItem) {
    return null;
  }
  const domRef: FormItemDomRef = {
    get current() {
      return elRef.value;
    },
    set current(value) {
      elRef.value = value;
    },
  };
  formItem.domRef = domRef;
  return elRef;
}
