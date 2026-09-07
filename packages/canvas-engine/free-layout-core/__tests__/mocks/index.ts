/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, provide } from 'vue';
import { mount } from '@vue/test-utils';
import { interfaces } from 'inversify';
import { FlowDocumentContainerModule, FlowNodeBaseType } from '@flowgram-vue/document';
import { PlaygroundMockTools, PlaygroundVueProvider, PlaygroundEntityContextKey } from '@flowgram-vue/core';

import { WorkflowSimpleLineContribution } from '../simple-line';
import {
  WorkflowDocument,
  WorkflowDocumentContainerModule,
  WorkflowJSON,
  WorkflowLinesManager,
} from '../../src';

/**
 * 创建基本的 Container
 */
export function createWorkflowContainer(): interfaces.Container {
  const container = PlaygroundMockTools.createContainer([
    FlowDocumentContainerModule,
    WorkflowDocumentContainerModule,
  ]);
  const linesManager = container.get(WorkflowLinesManager);
  linesManager.registerContribution(WorkflowSimpleLineContribution);
  linesManager.switchLineType(WorkflowSimpleLineContribution.type);
  return container;
}

export const baseJSON: WorkflowJSON = {
  nodes: [
    {
      id: 'start_0',
      type: 'start',
      meta: {
        position: { x: 0, y: 0 },
      },
      data: undefined,
    },
    {
      id: 'condition_0',
      type: 'condition',
      meta: {
        position: { x: 400, y: 0 },
      },
      data: undefined,
    },
    {
      id: 'end_0',
      type: 'end',
      meta: {
        position: { x: 800, y: 0 },
      },
      data: undefined,
    },
  ],
  edges: [
    {
      sourceNodeID: 'start_0',
      targetNodeID: 'condition_0',
      data: { a: 33 },
    },
    {
      sourceNodeID: 'condition_0',
      sourcePortID: 'if',
      targetNodeID: 'end_0',
    },
    {
      sourceNodeID: 'condition_0',
      sourcePortID: 'else',
      targetNodeID: 'end_0',
    },
  ],
};

export const nestJSON: WorkflowJSON = {
  nodes: [
    ...baseJSON.nodes,
    {
      id: 'loop_0',
      type: 'loop',
      meta: {
        position: { x: 1200, y: 0 },
      },
      data: undefined,
      blocks: [
        {
          id: 'break_0',
          type: 'break',
          meta: {
            position: { x: 0, y: 0 },
          },
          data: undefined,
        },
        {
          id: 'variable_0',
          type: 'variable',
          meta: {
            position: { x: 400, y: 0 },
          },
          data: undefined,
        },
      ],
      edges: [
        {
          sourceNodeID: 'break_0',
          targetNodeID: 'variable_0',
          data: { a: 33 },
        },
      ],
    },
  ],
  edges: [...baseJSON.edges],
};

export function createDocument(data: WorkflowJSON = baseJSON) {
  const container = createWorkflowContainer();
  const document = container.get<WorkflowDocument>(WorkflowDocument);
  document.fromJSON(data);
  return {
    document,
    container,
  };
}

export function mountComposable<T>(
  container: interfaces.Container,
  composable: () => T,
  entityId: string = 'start_0'
): { result: T; wrapper: ReturnType<typeof mount> } {
  let result: T | undefined;
  const Comp = defineComponent({
    setup() {
      result = composable();
      return () => h('div');
    },
  });
  const Inner = defineComponent({
    setup() {
      provide(PlaygroundEntityContextKey, container.get(WorkflowDocument).getNode(entityId));
      return () => h(Comp);
    },
  });
  const Root = defineComponent({
    setup() {
      return () =>
        h(
          PlaygroundVueProvider,
          { playgroundContainer: container },
          {
            default: () => h(Inner),
          }
        );
    },
  });
  const wrapper = mount(Root);
  return { result: result as T, wrapper };
}

export function createSubCanvasNodes(document: WorkflowDocument) {
  document.fromJSON({ nodes: [], edges: [] });
  const loopNode = document.createWorkflowNode({
    id: 'loop_0',
    type: 'loop',
    meta: {
      position: { x: -100, y: 0 },
      subCanvas: () => {
        const parentNode = document.getNode('loop_0');
        const canvasNode = document.getNode('subCanvas_0');
        if (!parentNode || !canvasNode) {
          return;
        }
        return {
          isCanvas: false,
          parentNode,
          canvasNode,
        };
      },
    },
  });
  const subCanvasNode = document.createWorkflowNode({
    id: 'subCanvas_0',
    type: FlowNodeBaseType.SUB_CANVAS,
    meta: {
      isContainer: true,
      position: { x: 100, y: 0 },
      subCanvas: () => ({
        isCanvas: true,
        parentNode: document.getNode('loop_0')!,
        canvasNode: document.getNode('subCanvas_0')!,
      }),
    },
  });
  document.linesManager.createLine({
    from: loopNode.id,
    to: subCanvasNode.id,
  });
  const variableNode = document.createWorkflowNode(
    {
      id: 'variable_0',
      type: 'variable',
      meta: {
        position: { x: 0, y: 0 },
      },
    },
    false,
    subCanvasNode.id
  );
  return {
    loopNode,
    subCanvasNode,
    variableNode,
  };
}
