/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { createDocument, mountComposable } from '../mocks';
import { useCurrentDomNode } from '../../src';

it('use-current-dom-node', async () => {
  const { container } = await createDocument();
  const { result, wrapper } = mountComposable(container, () => useCurrentDomNode());
  expect(result.tagName).toEqual('DIV');
  wrapper.unmount();
});
