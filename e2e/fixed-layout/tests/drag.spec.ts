/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { expect, test } from '@playwright/test';

import { cssEscape, getOffsetByLocator, waitForEditor } from '../utils';
import PageModel from './models';

const OFFSET = 10;

test.describe('test drag', () => {
  let editorPage: PageModel;

  test.beforeEach(async ({ page }) => {
    editorPage = new PageModel(page);
    await page.goto('/');
    await waitForEditor(page);
  });

  test('drag node', async ({ page }) => {
    const DRAG_NODE_ID = 'custom_0';
    const titleLocator = page.locator(`[data-node-id="${DRAG_NODE_ID}"] .demo-fixed-node-title`);
    const fromOffset = await getOffsetByLocator(titleLocator);
    const from = {
      x: fromOffset.centerX,
      y: fromOffset.centerY,
    };

    const toLocator = page.locator('[data-from="start_0"]').first();
    await toLocator.hover();
    const toOffset = await getOffsetByLocator(toLocator);
    const to = {
      x: toOffset.centerX,
      y: toOffset.centerY,
    };

    await titleLocator.evaluate((el, pos) => {
      el.dispatchEvent(
        new MouseEvent('mousedown', {
          bubbles: true,
          cancelable: true,
          clientX: pos.x,
          clientY: pos.y,
          buttons: 1,
        })
      );
    }, from);
    await page.mouse.move(to.x, to.y, { steps: 12 });
    await page.mouse.up();

    await expect
      .poll(async () => toLocator.getAttribute('data-to'), { timeout: 5000 })
      .toEqual(DRAG_NODE_ID);
  });

  test('drag branch', async ({ page }) => {
    const START_ID = 'branch_0';
    const END_ID = 'branch_2';
    const branchLocator = page.locator(`#${cssEscape(`$blockOrderIcon$${START_ID}`)}`);
    const fromOffset = await getOffsetByLocator(branchLocator);
    const from = {
      x: fromOffset.left + OFFSET,
      y: fromOffset.top + OFFSET,
    };
    const toBranchLocator = page.locator(`#${cssEscape(`$blockOrderIcon$${END_ID}`)}`);
    const toOffset = await getOffsetByLocator(toBranchLocator);
    const to = {
      x: toOffset.left - OFFSET / 2,
      y: toOffset.top + OFFSET,
    };
    await editorPage.drag(from, to);

    await expect
      .poll(async () => (await getOffsetByLocator(branchLocator)).centerX, { timeout: 5000 })
      .toBeGreaterThan(fromOffset.centerX);
  });
});
