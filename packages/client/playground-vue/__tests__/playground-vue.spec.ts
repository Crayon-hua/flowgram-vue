/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { mount } from '@vue/test-utils';
import { defineComponent, h } from 'vue';

import {
  PlaygroundVue,
  PlaygroundVueContent,
  type PlaygroundRef,
  usePlaygroundTools,
} from '../src';

describe('PlaygroundVue', () => {
  test('mounts PlaygroundVueRenderer and exposes plugin context', () => {
    const wrapper = mount(PlaygroundVue);
    const exposed = wrapper.vm as unknown as PlaygroundRef;
    expect(wrapper.find('.gedit-playground-container').exists()).toBe(true);
    expect(exposed.playground).toBeDefined();
    expect(typeof exposed.playground.toVueComponent).toBe('function');
    expect(exposed.playground.toVueComponent()).toBeTruthy();
    wrapper.unmount();
  });

  test('PlaygroundVueContent writes slot into PlaygroundContentLayer', async () => {
    const wrapper = mount(PlaygroundVue, {
      slots: {
        default: () =>
          h(PlaygroundVueContent, { className: 'content-host' }, () =>
            h('span', { class: 'slot-child' }, 'hello')
          ),
      },
    });
    await wrapper.vm.$nextTick();
    const exposed = wrapper.vm as unknown as PlaygroundRef;
    const layerNode = exposed.playground.node.querySelector('.gedit-playground-content-layer');
    expect(layerNode).not.toBeNull();
    expect(layerNode?.querySelector('.content-host')).not.toBeNull();
    expect(layerNode?.querySelector('.slot-child')?.textContent).toBe('hello');
    wrapper.unmount();
  });

  test('usePlaygroundTools zooms inside PlaygroundVue', async () => {
    const ToolsProbe = defineComponent({
      name: 'ToolsProbe',
      setup() {
        const tools = usePlaygroundTools({ maxZoom: 2, minZoom: 0.5 });
        return () => h('div', { class: 'zoom-label' }, String(tools.zoom));
      },
    });
    const wrapper = mount(PlaygroundVue, {
      slots: {
        default: () => h(ToolsProbe),
      },
    });
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.zoom-label').text()).toBe('1');
    const exposed = wrapper.vm as unknown as PlaygroundRef;
    exposed.playground.config.updateZoom(1.5, false);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.zoom-label').text()).toBe('1.5');
    wrapper.unmount();
  });
});
