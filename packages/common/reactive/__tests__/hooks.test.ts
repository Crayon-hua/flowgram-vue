/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, nextTick, onMounted } from 'vue';

import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';

import { useReactiveState, useReadonlyReactiveState, Tracker, ReactiveState } from '../src';

describe('hooks', () => {
  it('useReactiveState update more times', async () => {
    let renderTimes = 0;
    const Comp = defineComponent({
      setup() {
        const value = useReactiveState({ a: 0, b: 0 });
        onMounted(() => {
          value.a = 1;
          value.a = 2;
          value.b = 1;
          value.b = 2;
        });
        return () => {
          renderTimes++;
          return h('div', `${value.a} - ${value.b}`);
        };
      },
    });
    const wrapper = mount(Comp);
    Tracker.flush();
    await nextTick();
    expect(renderTimes).toEqual(2);
    expect(wrapper.text()).toEqual('2 - 2');
    wrapper.unmount();
  });
  it('useReactiveState sub component', async () => {
    let comp1RenderTimes = 0;
    let comp2RenderTimes = 0;
    const Comp1 = defineComponent({
      props: {
        value: { type: Object, required: true },
      },
      setup(props) {
        onMounted(() => {
          (props.value as { a: number }).a = 2;
        });
        return () => {
          comp1RenderTimes++;
          return h('div', String((props.value as { a: number }).a));
        };
      },
    });
    const Comp2 = defineComponent({
      setup() {
        const value = useReactiveState({ a: 0 });
        return () => {
          comp2RenderTimes++;
          return h(Comp1, { value });
        };
      },
    });
    const wrapper = mount(Comp2);
    function checkTimes(a: number, b: number) {
      expect(comp1RenderTimes).toEqual(a);
      expect(comp2RenderTimes).toEqual(b);
    }
    checkTimes(1, 1);
    Tracker.flush();
    await nextTick();
    checkTimes(2, 2);
    expect(wrapper.text()).toEqual('2');
    wrapper.unmount();
  });
  it('useReactiveState from outside', async () => {
    let comp1RenderTimes = 0;
    let comp2RenderTimes = 0;
    const state = new ReactiveState({ a: 0, b: 0 });
    const Comp1 = defineComponent({
      props: {
        value: { type: Object, required: true },
      },
      setup(props) {
        return () => {
          comp1RenderTimes++;
          return h('div', comp1RenderTimes >= 3 ? '-' : String((props.value as { a: number }).a));
        };
      },
    });
    const Comp2 = defineComponent({
      setup() {
        const value = useReactiveState(state);
        return () => {
          comp2RenderTimes++;
          return h(Comp1, { value });
        };
      },
    });
    const wrapper = mount(Comp2);
    function checkTimes(a: number, b: number) {
      expect(comp1RenderTimes).toEqual(a);
      expect(comp2RenderTimes).toEqual(b);
    }
    checkTimes(1, 1);
    state.value.b = 1;
    Tracker.flush();
    await nextTick();
    checkTimes(1, 1);
    state.value.a = 1;
    Tracker.flush();
    await nextTick();
    checkTimes(2, 2);
    state.value.a = 2;
    Tracker.flush();
    await nextTick();
    checkTimes(3, 3);
    expect(wrapper.text()).toEqual('-');
    state.value.a = 3;
    Tracker.flush();
    await nextTick();
    checkTimes(3, 3);
    wrapper.unmount();
  });
  it('useReactiveState nested', async () => {
    const state = new ReactiveState({ a: 0 });
    let comp1RenderTimes = 0;
    let comp2RenderTimes = 0;
    const Comp1 = defineComponent({
      setup() {
        const value = useReactiveState(state);
        onMounted(() => {
          value.a = 1;
        });
        return () => {
          comp1RenderTimes++;
          return h('div', String(value.a));
        };
      },
    });
    const Comp2 = defineComponent({
      setup() {
        const value = useReactiveState(state);
        onMounted(() => {
          value.a = 2;
        });
        return () => {
          comp2RenderTimes++;
          return h('div', [h(Comp1), ' - ', String(value.a)]);
        };
      },
    });
    function checkTimes(a: number, b: number) {
      expect(comp1RenderTimes).toEqual(a);
      expect(comp2RenderTimes).toEqual(b);
    }
    const wrapper = mount(Comp2);
    Tracker.flush();
    await nextTick();
    checkTimes(2, 2);
    expect(wrapper.text()).toEqual('2 - 2');
    wrapper.unmount();
  });
  it('useReadonlyReactiveState', () => {
    const state = new ReactiveState({ a: 0 });
    const Comp = defineComponent({
      setup() {
        const v = useReadonlyReactiveState(state);
        expect(() => {
          (v as any).a = 3;
        }).toThrowError(/readonly/);
        return () => h('div', String(v.a));
      },
    });
    const wrapper = mount(Comp);
    wrapper.unmount();
  });
});
