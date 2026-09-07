/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { beforeEach, afterEach, describe, expect, it } from 'vitest';
import { defineComponent, h } from 'vue';
import { mount, type VueWrapper } from '@vue/test-utils';
import { type interfaces } from 'inversify';
import { delay } from '@flowgram-vue/utils';
import {
  WorkflowDocument,
  InteractiveType,
  EditorCursorState,
  LineType,
} from '@flowgram-vue/free-layout-core';
import { Playground, PositionData } from '@flowgram-vue/editor';

import { type PlaygroundTools, usePlaygroundTools } from '../src';
import { createDocument, createHookWrapper, nestJSON, createSubCanvasNodes } from './utils.mock';

describe(
  'use-playground-tools',
  () => {
    let toolsData: PlaygroundTools;
    let playground: Playground;
    let container: interfaces.Container;
    let wrapper: VueWrapper;

    beforeEach(async () => {
      container = (await createDocument()).container;
      playground = container.get<Playground>(Playground);
      playground.ready();
      const HookWrapper = createHookWrapper(container);
      const ToolsHost = defineComponent({
        name: 'ToolsHost',
        setup() {
          toolsData = usePlaygroundTools();
          return () => h('div', { class: 'tools-host' });
        },
      });
      wrapper = mount(
        defineComponent({
          name: 'ToolsMount',
          setup() {
            return () =>
              h(HookWrapper, null, {
                default: () => h(ToolsHost),
              });
          },
        })
      );
    });

    afterEach(() => {
      wrapper.unmount();
    });

    it('zoomin', async () => {
      expect(toolsData.zoom).toEqual(1);
      toolsData.zoomin(false);
      expect(toolsData.zoom).toEqual(1.1);
    });
    it('zoomout', async () => {
      expect(toolsData.zoom).toEqual(1);
      toolsData.zoomout(false);
      expect(toolsData.zoom).toEqual(0.9);
    });
    it('fitview', async () => {
      playground.config.updateConfig({
        width: 1000,
        height: 800,
      });
      await toolsData.fitView(false);
      expect(playground.config.scrollData).toEqual({
        scrollX: -30,
        scrollY: -370,
      });
    });
    it('autoLayout', async () => {
      const doc = container.get(WorkflowDocument);
      const startPos = doc.getNode('start_0')!.getData(PositionData)!;
      const endPos = doc.getNode('end_0')!.getData(PositionData)!;
      expect(endPos.x - startPos.x).toEqual(800);
      const revert = await toolsData.autoLayout();
      expect(endPos.x - startPos.x).toEqual(620);
      revert();
      expect(endPos.x - startPos.x).toEqual(800);
    });
    it('autoLayout with nested JSON', async () => {
      const doc = container.get(WorkflowDocument);
      doc.fromJSON(nestJSON);
      await delay(10);
      const startPos = doc.getNode('start_0')!.getData(PositionData)!;
      const endPos = doc.getNode('end_0')!.getData(PositionData)!;
      expect(endPos.x - startPos.x).toEqual(800);
      const revert = await toolsData.autoLayout();
      expect(endPos.x - startPos.x).toEqual(810);
      revert();
      expect(endPos.x - startPos.x).toEqual(800);
    });
    it.skip('autoLayout with verticalLine', async () => {
      const document = container.get(WorkflowDocument);
      const { loopNode, subCanvasNode } = await createSubCanvasNodes(document);
      const loopPos = loopNode.getData(PositionData)!;
      const subCanvasPos = subCanvasNode.getData(PositionData)!;
      await delay(10);
      expect({
        x: loopPos.x,
        y: loopPos.y,
      }).toEqual({
        x: -100,
        y: 0,
      });
      expect({
        x: subCanvasPos.x,
        y: subCanvasPos.y,
      }).toEqual({
        x: 100,
        y: 0,
      });
      await toolsData.autoLayout();
      await delay(10);
      expect({
        x: loopPos.x,
        y: loopPos.y,
      }).toEqual({
        x: 140,
        y: 130,
      });
      expect({
        x: subCanvasPos.x,
        y: subCanvasPos.y,
      }).toEqual({
        x: 0,
        y: 290,
      });
    });
    it('switchLineType', async () => {
      expect(toolsData.lineType).toEqual(LineType.BEZIER);
      toolsData.switchLineType();
      expect(toolsData.lineType).toEqual(LineType.LINE_CHART);
      toolsData.switchLineType();
      expect(toolsData.lineType).toEqual(LineType.BEZIER);
    });
    it('setCursorState', async () => {
      await toolsData.setCursorState(() => EditorCursorState.GRAB);
      expect(toolsData.cursorState).toEqual('GRAB');

      await toolsData.setCursorState(EditorCursorState.SELECT);
      expect(toolsData.cursorState).toEqual('SELECT');
    });
    it('setInteractiveType', async () => {
      await toolsData.setInteractiveType(InteractiveType.MOUSE);
      expect(toolsData.interactiveType).toEqual(InteractiveType.MOUSE);
      expect(toolsData.cursorState).toEqual('GRAB');

      await toolsData.setInteractiveType(InteractiveType.PAD);
      expect(toolsData.interactiveType).toEqual(InteractiveType.PAD);
      expect(toolsData.cursorState).toEqual('SELECT');
    });
  },
  {
    timeout: 30000,
  }
);
