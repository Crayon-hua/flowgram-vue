/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';

import { Layer, Playground, createPlaygroundContainer } from '../src';
import { createPlayground } from '../__mocks__/playground-container.mock';
import { mountPlayground } from '../__mocks__/mount-playground';

class EmptyRenderLayer extends Layer {
  render = () => h('div', { class: 'empty-layer' });
}

describe('vue layer pipeline', () => {
  it('flushes an empty Layer whose render returns h(div)', () => {
    const playground = createPlayground();
    playground.registerLayer(EmptyRenderLayer);
    playground.ready();
    playground.flush();
    const layer = playground.getLayer(EmptyRenderLayer)!;
    expect(layer.node.querySelector('.empty-layer')).not.toBeNull();
  });

  it('mounts Playground with PlaygroundVueProvider + PlaygroundVueRenderer', () => {
    const container = createPlaygroundContainer();
    const playground = container.get(Playground);
    playground.registerLayer(EmptyRenderLayer);
    const wrapper = mountPlayground({ playgroundContainer: container }, () => h('div', { id: 'slot-child' }));
    expect(wrapper.find('.gedit-playground-container').exists()).toBe(true);
    expect(playground.node.querySelector('#slot-child')).not.toBeNull();
    expect(playground.getLayer(EmptyRenderLayer)!.node.querySelector('.empty-layer')).not.toBeNull();
    wrapper.unmount();
  });
});
