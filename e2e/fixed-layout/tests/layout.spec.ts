/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { expect, test } from '@playwright/test';

import { waitForEditor } from '../utils';

test('page render test', async ({ page }) => {
  await page.goto('/');
  await waitForEditor(page);
  await expect(page.locator('.gedit-playground-pipeline')).toBeVisible();
});
