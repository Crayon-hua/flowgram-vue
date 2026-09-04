/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h } from 'vue';
import { flushPromises, mount } from '@vue/test-utils';
import { Message } from '@phosphor/messaging';

import { createPlaygroundContainer } from '../src/playground-container';
import { createLayerVueAutorun } from '../src/core/pipeline/pipeline-vue-utils';
import { PipelineEntitiesImpl, PipelineMessage } from '../src/core';
import { ConfigEntity } from '../src/common';
import { createPlayground } from '../__mocks__/playground-container.mock';
import { mountPlayground } from '../__mocks__/mount-playground';
import {
  TestUtilsLayer,
  TestRenderLayer1,
  TestRenderLayer2,
  TestRenderLayer3,
  _TestEntity,
  MockEntityDataRegistry,
} from '../__mocks__/layers.mock';
import { entityManager } from '../__mocks__/create-entity.mock';

class TestConfigEntity extends ConfigEntity<any> {
  static type = TestConfigEntity.name;
}

describe('pipeline render', () => {
  beforeAll(() => {
    const ResizeObserverMock = vi.fn(() => ({
      observe: vi.fn(),
      unobserve: vi.fn(),
      disconnect: vi.fn(),
    }));
    vi.stubGlobal('ResizeObserver', ResizeObserverMock);
  });

  it('should pipeline rendered', () => {
    const wrapper = mountPlayground({ containerModules: [] }, () => h('div'));
    expect(wrapper.find('.gedit-playground-container').exists()).toBe(true);
    wrapper.unmount();
  });

  it('should pipeline rendered with flowContainer', () => {
    const wrapper = mountPlayground({
      containerModules: [],
      playgroundContainer: createPlaygroundContainer(),
    });
    expect(wrapper.find('.gedit-playground-container').exists()).toBe(true);
    wrapper.unmount();
  });

  it('should pipeline rendered with playgroundContext', () => {
    const wrapper = mountPlayground({
      containerModules: [],
      playgroundContext: {},
    });
    expect(wrapper.find('.gedit-playground-container').exists()).toBe(true);
    wrapper.unmount();
  });

  it('should pipeline implement entities', () => {
    const pipelineEntitiesImpl = new PipelineEntitiesImpl(entityManager);
    expect(pipelineEntitiesImpl.size).toEqual(0);
    entityManager.registerEntity(TestConfigEntity);
    expect(pipelineEntitiesImpl.has(TestConfigEntity)).toEqual(false);
  });

  it('pipeline-vue-utils', async () => {
    const playground = createPlayground();
    playground.ready();
    const testLayer = new TestUtilsLayer();
    playground.registerLayer(TestUtilsLayer);
    const renderer = playground.pipelineRegistry.renderer;
    let cbSignal = 1;
    const renderCb = () => {
      cbSignal++;
    };

    renderer.isReady = false;
    const first = createLayerVueAutorun(testLayer, () => h('div'), renderCb, renderer);
    first.autorun();
    await flushPromises();
    expect(cbSignal).toEqual(2);
    first.dispose();

    renderer.isReady = true;
    const second = createLayerVueAutorun(testLayer, () => h('div'), renderCb, renderer);
    second.autorun();
    await flushPromises();
    expect(cbSignal).toEqual(3);
    second.autorun();
    second.dispose();

    const throwing = createLayerVueAutorun(
      testLayer,
      () => {
        throw new Error('boom');
      },
      renderCb,
      renderer
    );
    throwing.autorun();
    throwing.dispose();

    const empty = createLayerVueAutorun(testLayer, () => null, renderCb, renderer);
    empty.autorun();
    expect(testLayer.node.childNodes.length).toBeGreaterThanOrEqual(0);
    empty.dispose();
  });

  it('pipeline-registry', () => {
    const playground = createPlayground();
    playground.ready();
    playground.registerLayer(TestRenderLayer3);
    const registry = playground.pipelineRegistry;
    const testLayer = registry.getLayer(TestRenderLayer3) as TestRenderLayer3;
    registry.onResizeEmitter.fire({ width: 0, height: 0, clientX: 0, clientY: 0 });
    registry.onFocusEmitter.fire();
    registry.onBlurEmitter.fire();
    registry.onZoomEmitter.fire(1);
    registry.onScrollEmitter.fire({ scrollX: 0, scrollY: 0 });
    expect(testLayer.resizeTimes).toEqual(1);
    expect(testLayer.focusTimes).toEqual(1);
    expect(testLayer.blurTimes).toEqual(1);
    expect(testLayer.zoomTimes).toEqual(1);
    expect(testLayer.scrollTimes).toEqual(1);

    registry.listenPlaygroundEvent('test', () => undefined);
    registry.renderer.node.parentNode!.dispatchEvent(new Event('test'));
    registry.renderer.node.parentNode!.dispatchEvent(new Event('test'));

    registry.processMessage(new Message(PipelineMessage.ZOOM));
    registry.processMessage(new Message(PipelineMessage.SCROLL));
    registry.processMessage(new Message('123'));
    expect(testLayer.zoomTimes).toEqual(2);
    expect(testLayer.scrollTimes).toEqual(2);
    testLayer.reloadEntities();
    expect(testLayer.isFocused).toEqual(false);
  });

  it('pipeline-entites', () => {
    const playground = createPlayground();
    playground.ready();
    playground.registerLayer(TestRenderLayer1);
    playground.registerLayer(TestRenderLayer2);
    const layer1 = playground.getLayer(TestRenderLayer1)!;
    const layer2 = playground.getLayer(TestRenderLayer2)!;
    layer1.autorun();
    layer2.render();
    const renderer = playground.pipelineRegistry.renderer;
    renderer.toVueComponent();
    const Comp = renderer.toVueComponent();
    const wrapper = mount(Comp);
    expect(wrapper).toBeDefined();
    wrapper.unmount();
  });

  it('pipeline-entities', () => {
    const playground = createPlayground();
    playground.ready();
    playground.registerLayer(TestRenderLayer1);
    const layer = playground.getLayer(TestRenderLayer1);
    entityManager.registerEntityData(MockEntityDataRegistry);
    const data = entityManager.getDataRegistryByType('mock') as any;
    const observeManager = layer?.observeManager;
    observeManager?.getEntities(data);
    observeManager?.createEntity(data, { savedInManager: false });
    expect(observeManager?.get(data, 'type')).toEqual(undefined);
    observeManager?.updateConfig(data, {});
    expect(observeManager?.getConfig(data)).toEqual(undefined);
    observeManager?.removeEntities(data);
    expect(observeManager?.createEntity(_TestEntity).type).toEqual('test-entity');
    observeManager?.getEntityDatas(data, data);
    observeManager?.getEntityDatas(data, data);
    expect(observeManager?.getConfig(data)).toEqual(undefined);
    for (const i of observeManager!) {
      expect(i).toBeDefined();
    }
  });

  it('pipeline-entities-selector', () => {
    const playground = createPlayground();
    playground.ready();
    const selector = playground.pipelineRegistry.selector;
    playground.registerLayer(TestRenderLayer1);
    const layer1 = playground.getLayer(TestRenderLayer1)!;
    entityManager.registerEntityData(MockEntityDataRegistry);
    const data = entityManager.getDataRegistryByType('mock') as any;
    selector.subscribleEntityByData(layer1, _TestEntity, data);
    const { datas } = selector.getLayerEntityDatas(layer1);
    expect(datas?.length).toEqual(0);
  });
});
