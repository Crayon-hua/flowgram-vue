/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { expect, test } from '@playwright/test';

import { waitForEditor } from '../utils';
import PageModel from './models';

test.describe('node operations', () => {
  let editorPage: PageModel;

  test.beforeEach(async ({ page }) => {
    editorPage = new PageModel(page);
    await page.goto('/');
    await waitForEditor(page);
  });

  test('node preview', async () => {
    const startCount = await editorPage.isStartNodeExist();
    const endCount = await editorPage.isEndNodeExist();
    const conditionCount = await editorPage.isConditionNodeExist();
    expect(startCount).toEqual(1);
    expect(endCount).toEqual(1);
    expect(conditionCount).toEqual(1);
  });

  test('add node', async () => {
    const prevCount = await editorPage.getNodeCount();
    await editorPage.insert('custom', {
      from: 'start_0',
      to: 'condition_0',
    });
    const defaultNodeCount = await editorPage.getNodeCount();
    expect(defaultNodeCount).toBeGreaterThan(prevCount);
  });
});
