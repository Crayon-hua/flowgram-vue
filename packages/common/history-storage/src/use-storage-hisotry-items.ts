/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { liveQuery } from 'dexie';
import { groupBy } from 'lodash-es';
import { reactive, toValue, watchEffect } from 'vue';
import type { MaybeRefOrGetter } from 'vue';
import { HistoryItem, HistoryOperation, HistoryStack } from '@flowgram-vue/history';

import { HistoryStorageManager } from './history-storage-manager';

export function useStorageHistoryItems(
  historyStorageManager: HistoryStorageManager,
  resourceURI: MaybeRefOrGetter<string>
): {
  items: HistoryItem[];
} {
  const state = reactive<{ items: HistoryItem[] }>({
    items: [],
  });

  watchEffect((onCleanup) => {
    const uri = toValue(resourceURI);
    const observable = liveQuery(async () => {
      const [historyItems, operations] = await Promise.all([
        historyStorageManager.db.allHistoryByResourceURI(uri),
        historyStorageManager.db.allOperationByResourceURI(uri),
      ]);

      const grouped = groupBy<HistoryOperation>(
        operations.map((o) => ({
          id: o.uuid,
          timestamp: o.timestamp,
          type: o.type,
          label: o.label,
          description: o.description,
          value: o.value ? JSON.parse(o.value) : undefined,
          uri: o.uri,
          historyId: o.historyId,
        })),
        'historyId'
      );
      return historyItems
        .sort((a, b) => (b.id as number) - (a.id as number))
        .map(
          (historyItem) =>
            ({
              id: historyItem.uuid,
              type: historyItem.type,
              timestamp: historyItem.timestamp,
              operations: grouped[historyItem.uuid] || [],
              time: HistoryStack.dateFormat(historyItem.timestamp),
              uri: historyItem.resourceURI,
            }) as HistoryItem
        );
    });

    const subscription = observable.subscribe({
      next: (value) => {
        state.items = value || [];
      },
      error: (err) => {
        console.error(err);
      },
    });

    onCleanup(() => subscription.unsubscribe());
  });

  return state;
}
