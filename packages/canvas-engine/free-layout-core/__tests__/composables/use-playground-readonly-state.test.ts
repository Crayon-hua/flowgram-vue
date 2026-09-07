/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { PlaygroundConfigEntity } from '@flowgram-vue/core';

import { createDocument, mountComposable } from '../mocks';
import { usePlaygroundReadonlyState } from '../../src';

describe('use-playground-readonly-state', () => {
  it('base', async () => {
    const { container } = await createDocument();
    const { result, wrapper } = mountComposable(container, () => usePlaygroundReadonlyState());
    expect(result.value).toEqual(false);
    container.get<PlaygroundConfigEntity>(PlaygroundConfigEntity).readonly = true;
    // 没有监听不会更新
    expect(result.value).toEqual(false);
    wrapper.unmount();
  });
  it('listen change', async () => {
    const { container } = await createDocument();
    const { result, wrapper } = mountComposable(container, () =>
      usePlaygroundReadonlyState(true)
    );
    expect(result.value).toEqual(false);
    container.get<PlaygroundConfigEntity>(PlaygroundConfigEntity).readonly = true;
    expect(result.value).toEqual(true);
    wrapper.unmount();
  });
});
