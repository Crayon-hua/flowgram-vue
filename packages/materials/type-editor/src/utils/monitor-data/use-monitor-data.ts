/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { onBeforeUnmount, ref } from 'vue';

import { type MonitorData } from './monitor-data';

export const useMonitorData = <Type>(
  monitorData: MonitorData<Type> | undefined
): { data: Type | undefined } => {
  const data = ref(monitorData?.data) as { value: Type | undefined };

  if (monitorData) {
    const dispose = monitorData.onDataChange(({ next }) => {
      data.value = next;
    });
    onBeforeUnmount(() => {
      dispose.dispose();
    });
  }

  return {
    get data() {
      return data.value;
    },
  };
};
