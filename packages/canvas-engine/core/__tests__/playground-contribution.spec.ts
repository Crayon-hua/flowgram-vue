/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';
import { flushPromises } from '@vue/test-utils';

import {
  Playground,
  createPlaygroundContainer,
  PlaygroundContribution,
  Layer,
  createPlaygroundPlugin,
} from '../src';
import { mountPlayground } from '../__mocks__/mount-playground';

export class Layer1 extends Layer {
  renderTimes = 0;

  render = () => {
    this.renderTimes += 1;
    return h('div');
  };
}

export class Layer2 extends Layer {
  renderTimes = 0;

  render = () => {
    this.renderTimes += 1;
    return h('div');
  };
}

describe('playground-contribution', () => {
  it('contribution bind', async () => {
    const container = createPlaygroundContainer();
    const lifecycle: string[] = [];
    container.bind(PlaygroundContribution).toConstantValue({
      onInit(playground: Playground) {
        playground.registerLayer(Layer1);
        playground.registerLayer(Layer2);
        playground.onAllLayersRendered(() => {
          lifecycle.push('onAllLayersRendered2');
        });
        lifecycle.push('onInit');
      },
      onReady(playground: Playground) {
        expect(playground.getLayer(Layer1)!.renderTimes).toEqual(1);
        lifecycle.push('onReady');
      },
      onAllLayersRendered(playground: Playground) {
        expect(playground.getLayer(Layer1)!.renderTimes).toEqual(1);
        expect(playground.getLayer(Layer2)!.renderTimes).toEqual(1);
        lifecycle.push('onAllLayersRendered');
      },
      onDispose() {
        lifecycle.push('onDispose');
      },
    } as PlaygroundContribution);
    const wrapper = mountPlayground({ playgroundContainer: container });
    await flushPromises();
    expect(lifecycle).toEqual(['onInit', 'onReady', 'onAllLayersRendered', 'onAllLayersRendered2']);
    wrapper.unmount();
    expect(lifecycle).toEqual([
      'onInit',
      'onReady',
      'onAllLayersRendered',
      'onAllLayersRendered2',
      'onDispose',
    ]);
  });

  it('createPlaygroundPlugin', async () => {
    const container = createPlaygroundContainer();
    const lifecycle: string[] = [];
    const wrapper = mountPlayground({
      playgroundContainer: container,
      plugins: () => [
        createPlaygroundPlugin({
          onInit(ctx) {
            ctx.playground.registerLayer(Layer1);
            ctx.playground.registerLayer(Layer2);
            lifecycle.push('onInit');
          },
          onReady(ctx) {
            expect(ctx.playground.getLayer(Layer1)!.renderTimes).toEqual(1);
            lifecycle.push('onReady');
          },
          onAllLayersRendered(ctx) {
            expect(ctx.playground.getLayer(Layer1)!.renderTimes).toEqual(1);
            expect(ctx.playground.getLayer(Layer2)!.renderTimes).toEqual(1);
            lifecycle.push('onAllLayersRendered');
          },
          onDispose() {
            lifecycle.push('onDispose');
          },
        }),
      ],
    });
    await flushPromises();
    expect(lifecycle).toEqual(['onInit', 'onReady', 'onAllLayersRendered']);
    wrapper.unmount();
    expect(lifecycle).toEqual(['onInit', 'onReady', 'onAllLayersRendered', 'onDispose']);
  });
});
