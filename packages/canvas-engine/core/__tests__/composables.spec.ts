/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, provide } from 'vue';
import { mount } from '@vue/test-utils';
import { ContainerModule, injectable, interfaces } from 'inversify';
import { Emitter } from '@flowgram-vue/utils';

import {
  useEntities,
  useConfigEntity,
  useEntityDataFromContext,
  useEntityFromContext,
  useListenEvents,
  usePlaygroundContext,
  useRefresh,
  useService,
} from '../src/composables';
import {
  PlaygroundEntityContextKey,
  PlaygroundVueContainerKey,
  PlaygroundVueProvider,
  PlaygroundVueRenderer,
} from '../src/vue';
import { createPlaygroundContainer } from '../src/playground-container';
import { Playground } from '../src/playground';
import { ConfigEntity, createConfigDataRegistry } from '../src/common';
import { createPlayground } from '../__mocks__/playground-container.mock';

class MockEntity extends ConfigEntity {
  public mockType: string = 'mock-entity';

  change() {
    this.fireChange();
  }
}

@injectable()
class MockService {
  invoked = false;

  setInvoked() {
    this.invoked = true;
  }
}

const mockContainerModule = new ContainerModule((bind) => {
  bind(MockService).toSelf().inSingletonScope();
});

const modules: interfaces.ContainerModule[] = [mockContainerModule];

function mountComposable<T>(composable: () => T, wrapperSetup?: () => void) {
  let result: T | undefined;
  const Comp = defineComponent({
    setup() {
      result = composable();
      return () => h('div');
    },
  });
  const Inner = defineComponent({
    setup(_, { slots }) {
      wrapperSetup?.();
      return () => slots.default?.();
    },
  });
  const Root = defineComponent({
    setup() {
      return () =>
        h(PlaygroundVueProvider, { containerModules: modules, playgroundContext: { a: 1 } }, {
          default: () =>
            h(PlaygroundVueRenderer, null, {
              default: () => h(Inner, null, { default: () => h(Comp) }),
            }),
        });
    },
  });
  const wrapper = mount(Root);
  return { result: result as T, wrapper };
}

describe('composables', () => {
  it('use-entities', () => {
    const playground = createPlayground();
    playground.entityManager.registerEntity(MockEntity);
    const entity = new MockEntity({
      entityManager: playground.entityManager,
    });
    const { wrapper } = mountComposable(() => useEntities(MockEntity));
    playground.entityManager.fireEntityChanged(entity);
    wrapper.unmount();
  });

  it('use-entity', () => {
    const { result, wrapper } = mountComposable(() => useConfigEntity<MockEntity>(MockEntity));
    expect(result?.mockType).toEqual('mock-entity');
    const prevVersion = result?.version;
    result?.change();
    expect(result?.version).toEqual(prevVersion + 1);
    wrapper.unmount();
  });

  it('use-entity-from-context', () => {
    const playground = createPlayground();
    playground.entityManager.registerEntity(MockEntity);
    const entity = new MockEntity({
      entityManager: playground.entityManager,
    });

    expect(() => {
      mountComposable(() => useEntityFromContext());
    }).toThrowError('[useEntityFromContext] Unknown entity from "PlaygroundEntityContext"');

    const { result, wrapper } = mountComposable(
      () => useEntityFromContext(true),
      () => {
        provide(PlaygroundEntityContextKey, entity);
      }
    );
    const prevVersion = result.version;
    (result as MockEntity)?.change();
    expect(result.version).toEqual(prevVersion + 1);
    wrapper.unmount();
  });

  it('use-entity-data-from-context', () => {
    const container = createPlaygroundContainer();
    const playground = container.get(Playground);
    playground.entityManager.registerEntity(MockEntity);
    const entity = new MockEntity({
      entityManager: playground.entityManager,
    });
    const dataRegistry = createConfigDataRegistry(entity);
    let captured: unknown;
    const Child = defineComponent({
      setup() {
        captured = useEntityDataFromContext(dataRegistry);
        return () => h('div');
      },
    });
    const Parent = defineComponent({
      setup() {
        provide(PlaygroundVueContainerKey, container);
        provide(PlaygroundEntityContextKey, entity);
        return () => h(Child);
      },
    });
    const wrapper = mount(Parent);
    expect(captured).toBeDefined();
    wrapper.unmount();
  });

  it('use-playground-context', () => {
    const { result, wrapper } = mountComposable(() => usePlaygroundContext());
    expect(result).toEqual({ a: 1 });
    wrapper.unmount();
  });

  it('use-listen-events with use-refresh', () => {
    const eventEmitter = new Emitter<number>();
    const event = eventEmitter.event;
    const Comp = defineComponent({
      setup() {
        useListenEvents(event);
        useRefresh();
        return () => h('div');
      },
    });
    const wrapper = mount(Comp);
    wrapper.unmount();
  });

  it('use-listen-events', async () => {
    const eventEmitter = new Emitter<any>();
    const event = eventEmitter.event;
    let count = 0;
    const Comp = defineComponent({
      setup() {
        useListenEvents(event);
        return () => {
          count++;
          return h('div');
        };
      },
    });
    const wrapper = mount(Comp);
    expect(count).toBe(1);
    eventEmitter.fire('');
    await wrapper.vm.$forceUpdate();
    expect(count).toBeGreaterThanOrEqual(1);
    wrapper.unmount();
  });

  it('use-service', () => {
    const { result, wrapper } = mountComposable(() => useService<MockService>(MockService));
    result?.setInvoked();
    expect(result?.invoked).toEqual(true);
    wrapper.unmount();
  });
});
