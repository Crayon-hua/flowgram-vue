/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { FlowRendererKey } from '@flowgram.ai/renderer';

import { defaultFixedSemiMaterials, PlaygroundTools } from '../src';

describe('@flowgram.ai/fixed-semi-materials', () => {
  test('registers native Vue chrome for add/collapse keys', () => {
    expect(defaultFixedSemiMaterials[FlowRendererKey.ADDER]).toBeTruthy();
    expect(defaultFixedSemiMaterials[FlowRendererKey.COLLAPSE]).toBeTruthy();
    expect(defaultFixedSemiMaterials[FlowRendererKey.BRANCH_ADDER]).toBeTruthy();
    expect(defaultFixedSemiMaterials[FlowRendererKey.SLOT_ADDER]).toBeTruthy();
    expect(PlaygroundTools).toBeTruthy();
  });
});
