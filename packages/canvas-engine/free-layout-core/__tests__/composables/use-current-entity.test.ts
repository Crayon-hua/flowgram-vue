/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { createDocument, mountComposable } from '../mocks';
import { useCurrentEntity } from '../../src';

it('use-current-entity', async () => {
  const { container } = await createDocument();
  const { result, wrapper } = mountComposable(container, () => useCurrentEntity());
  expect(result.id).toEqual('start_0');
  wrapper.unmount();
});
