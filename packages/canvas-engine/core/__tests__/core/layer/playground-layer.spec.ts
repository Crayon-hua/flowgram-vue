/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';

import { EditorState, PlaygroundLayer } from '../../../src';
import { createPlayground } from '../../../__mocks__/playground-container.mock';
import { mountPlayground } from '../../../__mocks__/mount-playground';

describe('Layer', () => {
  beforeAll(() => {
    mountPlayground({}, () => h('div', { id: 'div' }));
  });

  test('playground-layer', () => {
    const playground = createPlayground();
    playground.registerLayer(PlaygroundLayer);
    const playgroundLayer = playground.getLayer(PlaygroundLayer)!;
    const registry = playground.pipelineRegistry;
    playgroundLayer.options.preventGlobalGesture = true;
    playground.ready();
    document.body.appendChild(playgroundLayer.pipelineNode.parentElement!);

    const editorStateConfig = (playgroundLayer as any).editorStateConfig;

    expect(editorStateConfig.is(EditorState.STATE_GRAB.id)).toBe(false);
    registry.renderer.node.parentNode!.dispatchEvent(
      new MouseEvent('mousedown', {
        button: 1,
      })
    );
    expect(editorStateConfig.is(EditorState.STATE_GRAB.id)).toBe(true);

    editorStateConfig?.changeState(EditorState.STATE_SELECT.id, new MouseEvent('mousedown') as any);
    expect(editorStateConfig.is(EditorState.STATE_SELECT.id)).toBe(true);

    editorStateConfig?.changeState(
      EditorState.STATE_MOUSE_FRIENDLY_SELECT.id,
      new MouseEvent('mousedown') as any
    );
    expect(editorStateConfig.is(EditorState.STATE_MOUSE_FRIENDLY_SELECT.id)).toBe(true);
    expect(playgroundLayer.config.cursor).toBe('grab');

    registry.renderer.node.parentNode!.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Shift',
        code: 'ShiftLeft',
        shiftKey: true,
        bubbles: true,
        cancelable: true,
      })
    );
    expect(playgroundLayer.config.cursor).toBe('');

    registry.renderer.node.parentNode!.dispatchEvent(
      new KeyboardEvent('keyup', {
        key: 'Shift',
        code: 'ShiftLeft',
        shiftKey: true,
        bubbles: true,
        cancelable: true,
      })
    );

    registry.renderer.node.dispatchEvent(
      new MouseEvent('wheel', {
        deltaY: 100,
        bubbles: true,
        cancelable: true,
      } as any)
    );

    editorStateConfig?.changeState(EditorState.STATE_SELECT.id, new MouseEvent('mousedown') as any);
    registry.onFocusEmitter.fire();
    registry.renderer.node.parentNode!.dispatchEvent(
      new KeyboardEvent('keypress', {
        key: ' ',
        code: 'Space',
        bubbles: true,
        cancelable: true,
      })
    );
    expect(editorStateConfig.isPressingSpaceBar).toBe(true);

    registry.renderer.node.parentNode!.dispatchEvent(
      new MouseEvent('mousedown', {
        clientX: 100,
        clientY: 100,
      })
    );

    document.body.removeChild(playgroundLayer.pipelineNode.parentElement!);
    playgroundLayer?.dispose();
  });
});
