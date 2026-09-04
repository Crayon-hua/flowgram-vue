/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, nextTick } from 'vue';

import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';

import { observe, Tracker, ReactiveBaseState } from '../src';

function delay(v = 0): Promise<void> {
  return new Promise((res) => setTimeout(res, v));
}

async function flushTrackerAndVue() {
  Tracker.flush();
  await nextTick();
}

function createComp(name: string): {
  Comp: any;
  renderTimes: number;
  name: string;
  fireRender: () => void;
} {
  let renderTimes = 0;
  const state = new ReactiveBaseState(0);
  const Comp = observe((props: any) => {
    renderTimes++;
    return h('span', [
      String(state.value),
      typeof props.children === 'function' ? props.children(state.value) : props.children,
    ]);
  });
  return {
    Comp,
    name,
    get renderTimes(): number {
      return renderTimes;
    },
    fireRender(): void {
      state.value += 1;
    },
  };
}

describe('observe', () => {
  it('base', async () => {
    const comp = createComp('comp1');
    const wrapper = mount(comp.Comp);
    expect(comp.renderTimes).toEqual(1);
    expect(wrapper.text()).toEqual('0');
    comp.fireRender();
    await flushTrackerAndVue();
    expect(comp.renderTimes).toEqual(2);
    expect(wrapper.text()).toEqual('1');
    comp.fireRender();
    await flushTrackerAndVue();
    expect(comp.renderTimes).toEqual(3);
    expect(wrapper.text()).toEqual('2');
    comp.fireRender();
    await delay();
    await nextTick();
    expect(comp.renderTimes).toEqual(4);
    expect(wrapper.text()).toEqual('3');
    wrapper.unmount();
  });
  it('render nested', async () => {
    const comp1 = createComp('comp1');
    const comp2 = createComp('comp2');
    const checkTimes = (v1: number, v2: number) => {
      expect(comp1.renderTimes).toEqual(v1);
      expect(comp2.renderTimes).toEqual(v2);
    };
    const wrapper = mount(comp1.Comp, {
      slots: {
        default: () => h(comp2.Comp),
      },
    });
    checkTimes(1, 1);
    comp1.fireRender();
    await flushTrackerAndVue();
    checkTimes(2, 1);
    comp2.fireRender();
    await flushTrackerAndVue();
    checkTimes(2, 2);
    comp1.fireRender();
    comp2.fireRender();
    await flushTrackerAndVue();
    checkTimes(3, 3);
    wrapper.unmount();
  });
  it('render nested with renderProps', async () => {
    const comp1 = createComp('comp1');
    const comp2 = createComp('comp2');
    const checkTimes = (v1: number, v2: number) => {
      expect(comp1.renderTimes).toEqual(v1);
      expect(comp2.renderTimes).toEqual(v2);
    };
    const wrapper = mount(comp1.Comp, {
      props: {
        children: (n: number) => h(comp2.Comp, { n }),
      },
    });
    checkTimes(1, 1);
    comp1.fireRender();
    await flushTrackerAndVue();
    checkTimes(2, 2);
    comp2.fireRender();
    await flushTrackerAndVue();
    checkTimes(2, 3);
    comp1.fireRender();
    comp2.fireRender();
    await flushTrackerAndVue();
    checkTimes(3, 4);
    wrapper.unmount();
  });
});
