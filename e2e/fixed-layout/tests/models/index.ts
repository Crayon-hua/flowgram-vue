/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Page } from '@playwright/test';

import type { DragPosition } from '../typings';

type InsertEdgeOptions = {
  from: string;
  to: string;
};

class FixedLayoutModel {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  public async getNodeCount() {
    return await this.page.locator('.gedit-flow-activity-node').count();
  }

  public async isStartNodeExist() {
    return await this.page.locator('[data-node-id="start_0"]').count();
  }

  public async isEndNodeExist() {
    return await this.page.locator('[data-node-id="end_0"]').count();
  }

  public async isConditionNodeExist() {
    return await this.page.locator('[data-node-id="$blockIcon$condition_0"]').count();
  }

  public async drag(from: DragPosition, to: DragPosition) {
    await this.page.mouse.move(from.x, from.y);
    await this.page.mouse.down();
    await this.page.mouse.move(to.x, to.y, { steps: 8 });
    await this.page.mouse.up();
  }

  public async insert(searchText: string, { from, to }: InsertEdgeOptions) {
    const preCount = await this.getNodeCount();
    const element = this.page.locator(
      `[data-testid="sdk.flowcanvas.line.adder"][data-from="${from}"][data-to="${to}"]`
    );

    await element.waitFor({ state: 'visible' });
    await element.scrollIntoViewIfNeeded();
    await element.hover({ timeout: 3000 });

    await element.locator('details').evaluate((details, type) => {
      const root = details as HTMLDetailsElement;
      root.open = true;
      const btn = Array.from(root.querySelectorAll('button')).find(
        (item) => item.textContent?.trim() === type
      );
      if (!btn) {
        throw new Error(`No adder option for type ${type}`);
      }
      btn.click();
    }, searchText);

    await this.page.waitForFunction(
      (expectedCount) =>
        document.querySelectorAll('.gedit-flow-activity-node').length >= expectedCount,
      preCount + 1
    );
  }
}

export default FixedLayoutModel;
