/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { Page } from '@playwright/test';

type DragPosition = {
  x: number;
  y: number;
};

class FreeLayoutModel {
  public readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async getNodeCount() {
    return await this.page.evaluate(
      () => document.querySelectorAll('[data-testid="sdk.workflow.canvas.node"]').length
    );
  }

  public async isStartNodeExist() {
    return await this.page.locator('[data-node-id="start_0"]').count();
  }

  public async isEndNodeExist() {
    return await this.page.locator('[data-node-id="end_0"]').count();
  }

  public async isConditionNodeExist() {
    return await this.page.locator('[data-node-id="node_0"]').count();
  }

  public async drag(from: DragPosition, to: DragPosition) {
    await this.page.mouse.move(from.x, from.y);
    await this.page.mouse.down();
    await this.page.mouse.move(to.x, to.y, { steps: 12 });
    await this.page.mouse.up();
  }

  async addConditionNode() {
    const preCount = await this.getNodeCount();
    const card = this.page.locator('.demo-free-card', { hasText: /^Condition$/ });
    const canvas = this.page.locator('.gedit-playground-pipeline');
    await card.scrollIntoViewIfNeeded();
    const canvasBox = await canvas.boundingBox();
    if (!canvasBox) {
      throw new Error('Canvas is not visible');
    }

    await card.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      el.dispatchEvent(
        new MouseEvent('mousedown', {
          bubbles: true,
          cancelable: true,
          clientX: rect.x + rect.width / 2,
          clientY: rect.y + rect.height / 2,
          buttons: 1,
        })
      );
    });
    await this.page.waitForFunction(() =>
      Array.from(document.body.children).some(
        (node) =>
          node instanceof HTMLElement &&
          node.style.position === 'absolute' &&
          node.style.zIndex === '1000'
      )
    );
    await this.page.mouse.move(canvasBox.x + canvasBox.width - 80, canvasBox.y + 80, { steps: 16 });
    await this.page.mouse.up();

    await this.page.waitForFunction(
      (expectedCount) =>
        document.querySelectorAll('[data-testid="sdk.workflow.canvas.node"]').length >
        expectedCount,
      preCount
    );
  }
}

export default FreeLayoutModel;
