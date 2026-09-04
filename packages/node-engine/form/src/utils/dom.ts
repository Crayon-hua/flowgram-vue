/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

export interface NativeChangeEvent {
  target: EventTarget & {
    value?: any;
    type?: string;
    checked?: boolean;
  };
}

export function isNativeChangeEvent(e: unknown): e is NativeChangeEvent {
  return (
    typeof e === 'object' &&
    e !== null &&
    'target' in e &&
    typeof (e as NativeChangeEvent).target === 'object'
  );
}

export function isCheckBoxEvent(e: unknown): e is NativeChangeEvent {
  return (
    typeof e === 'object' &&
    e !== null &&
    'target' in e &&
    typeof (e as NativeChangeEvent).target === 'object' &&
    (e as NativeChangeEvent).target.type === 'checkbox'
  );
}
