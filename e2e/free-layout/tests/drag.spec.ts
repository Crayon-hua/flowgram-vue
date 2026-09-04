/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { expect, test } from '@playwright/test';

import { getOffsetByLocator, waitForEditor } from '../utils';
import PageModel from './models';

test.describe('test drag', () => {
  let editorPage: PageModel;

  test.beforeEach(async ({ page }) => {
    editorPage = new PageModel(page);
    await page.goto('/');
    await waitForEditor(page);
  });

  test('drag node', async ({ page }) => {
    const nodeLocator = page.locator('[data-node-id="100260"]');
    const titleLocator = page.locator('[data-node-id="100260"] .demo-free-node-title');
    const before = await getOffsetByLocator(nodeLocator);
    const fromOffset = await getOffsetByLocator(titleLocator);
    const from = {
      x: fromOffset.centerX,
      y: fromOffset.centerY,
    };
    const to = {
      x: from.x + 120,
      y: from.y + 80,
    };

    await editorPage.drag(from, to);

    await expect
      .poll(
        async () => {
          const after = await getOffsetByLocator(nodeLocator);
          return (
            Math.abs(after.centerX - before.centerX) + Math.abs(after.centerY - before.centerY)
          );
        },
        { timeout: 5000 }
      )
      .toBeGreaterThan(30);
  });
});
