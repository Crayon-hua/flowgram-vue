/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { createDocument, mountComposable } from '../mocks';
import { useWorkflowDocument } from '../../src';

describe('use-workflow-document', () => {
  it('base', async () => {
    const { container, document } = await createDocument();
    const { result, wrapper } = mountComposable(container, () => useWorkflowDocument());
    expect(result).toEqual(document);
    wrapper.unmount();
  });
});
