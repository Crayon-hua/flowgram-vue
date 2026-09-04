/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';

import { EditorState, PlaygroundLayer } from '../src';
import { createPlayground } from '../__mocks__/playground-container.mock';
import { TestUtilsLayer } from '../__mocks__/layers.mock';
import { mountPlayground } from '../__mocks__/mount-playground';

describe('Layer', () => {
  beforeAll(() => {
    mountPlayground({}, () => h('div'));
  });

  test('layer', () => {
    const playground = createPlayground();
    playground.registerLayer(TestUtilsLayer);
    const testLayer = playground.getLayer(TestUtilsLayer)!;
    const cache = testLayer.createDOMCache('cache', 'mock children');
    expect(cache.get()).not.toBeNull();
    testLayer.node = null as any;
    expect(() => testLayer.createDOMCache('cache')).toThrowError(
      new Error('DomCache need a parent dom node.')
    );

    const pos = testLayer.getPosFromMouseEvent({ clientX: 0, clientY: 0 });
    expect(pos).toEqual({
      x: 0,
      y: 0,
    });
    const pos2 = testLayer.getPosFromMouseEvent({ clientX: 0, clientY: 0 }, false);
    expect(pos2).toEqual({
      x: 0,
      y: 0,
    });
  });

  test('playground-layer', () => {
    const playground = createPlayground();
    playground.registerLayer(PlaygroundLayer);
    const playgroundLayer = playground.getLayer(PlaygroundLayer);
    const registry = playground.pipelineRegistry;
    if (playgroundLayer) {
      playgroundLayer.options.preventGlobalGesture = true;
    }
    playground.ready();
    let testEventCount = 0;
    registry.listenGlobalEvent('test-event', () => {
      testEventCount++;
      return undefined;
    });
    document.dispatchEvent(new Event('test-event'));
    expect(testEventCount).toEqual(1);

    document.dispatchEvent(new Event('keypress'));
    document.dispatchEvent(new Event('keyup'));

    registry.renderer.node.parentNode!.dispatchEvent(new Event('wheel'));

    const editorStateConfig = playgroundLayer?.editorStateConfig as any;
    editorStateConfig?.changeState(EditorState.STATE_GRAB.id, new MouseEvent('mousedown') as any);
    registry.renderer.node.parentNode!.dispatchEvent(new Event('mousedown'));
    editorStateConfig?.registerState({
      id: 'TEST_STATE',
      cancelMode: 'esc',
      handle: () => null,
    });
    document.dispatchEvent(new Event('keydown'));
    editorStateConfig?.changeState('TEST_STATE', new MouseEvent('mousedown') as any);

    editorStateConfig?.onCancel(EditorState.STATE_GRAB.id, () => {});
    editorStateConfig?.onCancel('TEST_STATE', () => {});
    playgroundLayer?.createGesture();
    playgroundLayer?.dispose();
  });
});
