/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, onBeforeUnmount, ref, shallowRef, watch, type VNode } from 'vue';

import { DisposableCollection } from '@flowgram-vue/utils';
import type { FlowNodeEntity } from '@flowgram-vue/document';

import { TestRunFormEntity } from '../../services/form/form';
import { FormEngineProps, isFormEmpty } from '../../form-engine';
import { useTestRunService } from './use-test-run-service';

interface UseFormOptions {
  node?: FlowNodeEntity;
  /** form loading */
  loadingRenderer?: VNode | null;
  /** form empty */
  emptyRenderer?: VNode | null;
  defaultValues?: FormEngineProps['defaultValues'];
  onMounted?: FormEngineProps['onMounted'];
  onUnmounted?: FormEngineProps['onUnmounted'];
  onFormValuesChange?: FormEngineProps['onFormValuesChange'];
}

export const useCreateForm = ({
  node,
  loadingRenderer,
  emptyRenderer,
  defaultValues,
  onMounted,
  onUnmounted,
  onFormValuesChange,
}: UseFormOptions) => {
  const testRun = useTestRunService();
  const loading = ref(false);
  const form = shallowRef<TestRunFormEntity | null>(null);
  const renderer = computed(() => {
    if (loading.value || !form.value) {
      return loadingRenderer;
    }

    const isEmpty = isFormEmpty(form.value.schema);

    return form.value.render({
      defaultValues,
      onFormValuesChange,
      children: isEmpty ? emptyRenderer : null,
    });
  });

  const compute = async () => {
    if (!node) {
      return;
    }
    try {
      loading.value = true;
      const formEntity = await testRun.createForm(node);
      form.value = formEntity;
    } finally {
      loading.value = false;
    }
  };

  watch(
    () => node,
    () => {
      void compute();
    },
    { immediate: true }
  );

  watch(
    form,
    (next, _prev, onCleanup) => {
      if (!next) {
        return;
      }
      const disposable = new DisposableCollection(
        next.onFormMounted((data) => {
          onMounted?.(data);
        }),
        next.onFormUnmounted(() => {
          onUnmounted?.();
        })
      );
      onCleanup(() => disposable.dispose());
    }
  );

  onBeforeUnmount(() => {
    form.value = null;
  });

  return {
    renderer,
    loading,
    form,
  };
};
