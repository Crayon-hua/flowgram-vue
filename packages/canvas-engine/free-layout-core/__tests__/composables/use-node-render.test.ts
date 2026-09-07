/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h } from 'vue';
import { mount } from '@vue/test-utils';
import { interfaces } from 'inversify';
import { delay } from '@flowgram-vue/utils';
import { FlowNodeRenderData } from '@flowgram-vue/document';
import { PositionData } from '@flowgram-vue/core';

import { createDocument, mountComposable } from '../mocks';
import {
  useNodeRender,
  WorkflowDocument,
  WorkflowNodeEntity,
  WorkflowSelectService,
} from '../../src';

function clickEvent(target?: EventTarget, init?: MouseEventInit): MouseEvent {
  const event = new MouseEvent('click', { bubbles: true, cancelable: true, ...init });
  if (target) {
    Object.defineProperty(event, 'target', { value: target });
  }
  return event;
}

describe('use-node-render', () => {
  let container: interfaces.Container;
  let doc: WorkflowDocument;
  let node: WorkflowNodeEntity;
  let domNode: HTMLDivElement;
  beforeEach(async () => {
    container = (await createDocument()).container;
    doc = container.get(WorkflowDocument)!;
    node = doc.getNode('start_0')!;
    domNode = node.getData(FlowNodeRenderData).node!;
  });
  it('select node and listen change', async () => {
    const { result, wrapper } = mountComposable(container, () => useNodeRender());
    expect(result.selected).toEqual(false);
    expect(result.activated).toEqual(false);
    result.selectNode(clickEvent(domNode));
    expect(result.selected).toEqual(true);
    expect(result.activated).toEqual(true);
    container.get<WorkflowSelectService>(WorkflowSelectService).clear();
    expect(result.selected).toEqual(false);
    expect(result.activated).toEqual(false);
    wrapper.unmount();
  });
  it('toggle select', async () => {
    const { result, wrapper } = mountComposable(container, () => useNodeRender());
    result.selectNode(clickEvent(undefined, { shiftKey: true }));
    expect(result.selected).toEqual(true);
    result.selectNode(clickEvent(undefined, { shiftKey: true }));
    expect(result.selected).toEqual(false);
    wrapper.unmount();
  });
  it('delete node', async () => {
    const { result, wrapper } = mountComposable(container, () => useNodeRender());
    result.deleteNode();
    expect(node.disposed).toEqual(true);
    wrapper.unmount();
  });
  it('start drag', async () => {
    const { result, wrapper } = mountComposable(container, () => useNodeRender());
    const Button = defineComponent({
      setup() {
        return () => h('button', { onClick: result.startDrag }, 'Click Me');
      },
    });
    const btn = mount(Button);
    await btn.trigger('click');
    document.dispatchEvent(
      new MouseEvent('mousemove', {
        bubbles: true,
        cancelable: true,
        clientX: 100,
        clientY: 100,
      })
    );
    expect(result.selected).toEqual(true);
    expect(node.getData(PositionData).toJSON()).toEqual({ x: 100, y: 100 });
    result.selectNode(clickEvent(undefined, { shiftKey: true }));
    // 拖拽时候无法再次触发选中事件
    expect(result.selected).toEqual(true);
    document.dispatchEvent(
      new MouseEvent('mouseup', {
        bubbles: true,
        cancelable: true,
        clientX: 100,
        clientY: 100,
      })
    );
    await delay(10);
    // 拖拽结束可以取消选中
    result.selectNode(clickEvent(undefined, { shiftKey: true }));
    expect(result.selected).toEqual(false);
    btn.unmount();
    wrapper.unmount();
  });
  it('start drag input', async () => {
    const { result, wrapper } = mountComposable(container, () => useNodeRender());
    const Input = defineComponent({
      setup() {
        return () => h('input', { onClick: result.startDrag });
      },
    });
    const input = mount(Input);
    await input.trigger('click');
    expect(result.selected).toEqual(true);
    document.dispatchEvent(
      new MouseEvent('mousemove', {
        bubbles: true,
        cancelable: true,
        clientX: 100,
        clientY: 100,
      })
    );
    // input 无法拖拽
    expect(node.getData(PositionData).toJSON()).toEqual({ x: 0, y: 0 });
    input.unmount();
    wrapper.unmount();
  });
});
