/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  type PropType,
} from 'vue';
import clsx from 'clsx';

import type { Area } from '../../types';
import type { PanelEntity } from '../../services/panel-factory';
import { usePanelManager } from '../../composables/use-panel-manager';
import { usePanelStore } from '../../composables/use-panel';
import { PanelContextKey } from '../../contexts';

const PanelItem = defineComponent({
  name: 'PanelItem',
  props: {
    panel: { type: Object as PropType<PanelEntity>, required: true },
    hidden: { type: Boolean, default: false },
  },
  setup(props) {
    const panelManager = usePanelManager();
    const elRef = ref<HTMLDivElement | null>(null);
    const isHorizontal = computed(() => ['right', 'docked-right'].includes(props.panel.area));
    const storeState = usePanelStore((s) => ({
      size: s.size,
      fullscreen: s.fullscreen,
    }));
    const layerSize = ref(storeState.value.size);

    const currentSize = computed(() =>
      storeState.value.fullscreen ? layerSize.value : storeState.value.size
    );
    const sizeStyle = computed(() =>
      isHorizontal.value ? { width: `${currentSize.value}px` } : { height: `${currentSize.value}px` }
    );

    const handleResize = (next: number) => {
      let nextSize = next;
      if (typeof props.panel.factory.maxSize === 'number' && nextSize > props.panel.factory.maxSize) {
        nextSize = props.panel.factory.maxSize;
      } else if (
        typeof props.panel.factory.minSize === 'number' &&
        nextSize < props.panel.factory.minSize
      ) {
        nextSize = props.panel.factory.minSize;
      }
      props.panel.store.setState({ size: nextSize });
    };

    onMounted(() => {
      if (elRef.value && !storeState.value.fullscreen) {
        const { width, height } = elRef.value.getBoundingClientRect();
        const realSize = isHorizontal.value ? width : height;
        props.panel.store.setState({ size: realSize });
      }
    });

    let observer: ResizeObserver | undefined;
    const syncObserver = () => {
      observer?.disconnect();
      observer = undefined;
      if (!storeState.value.fullscreen) {
        return;
      }
      const layer = props.panel.layer;
      if (!layer) {
        return;
      }
      observer = new ResizeObserver(([entry]) => {
        const { width, height } = entry.contentRect;
        layerSize.value = isHorizontal.value ? width : height;
      });
      observer.observe(layer);
    };

    onMounted(syncObserver);
    onBeforeUnmount(() => observer?.disconnect());

    return () => {
      void storeState.value.fullscreen;
      syncObserver();
      const resizeBar = props.panel.resizable
        ? panelManager.config.resizeBarRender({
            size: storeState.value.size,
            direction: isHorizontal.value ? 'vertical' : 'horizontal',
            onResize: handleResize,
          })
        : null;
      return h(
        'div',
        {
          class: clsx(
            'gedit-flow-panel-wrap',
            isHorizontal.value ? 'panel-horizontal' : 'panel-vertical'
          ),
          ref: elRef,
          style: {
            display: props.hidden ? 'none' : 'block',
            ...props.panel.factory.style,
            ...props.panel.config.style,
            ...sizeStyle.value,
          },
        },
        [resizeBar, props.panel.renderer]
      );
    };
  },
});

const PanelContextWrap = defineComponent({
  name: 'PanelContextWrap',
  props: {
    panel: { type: Object as PropType<PanelEntity>, required: true },
    hidden: { type: Boolean, default: false },
  },
  setup(props) {
    provide(PanelContextKey, props.panel);
    return () => h(PanelItem as any, { panel: props.panel, hidden: props.hidden });
  },
});

export const PanelArea = defineComponent({
  name: 'PanelArea',
  props: {
    area: { type: String as PropType<Area>, required: true },
  },
  setup(props) {
    const panelManager = usePanelManager();
    const panels = ref(panelManager.getPanels(props.area));
    let pending: ReturnType<typeof setTimeout> | undefined;

    const dispose = panelManager.onPanelsChange(() => {
      if (pending) {
        clearTimeout(pending);
      }
      pending = setTimeout(() => {
        panels.value = panelManager.getPanels(props.area);
      }, 0);
    });

    onBeforeUnmount(() => {
      if (pending) {
        clearTimeout(pending);
      }
      dispose.dispose();
    });

    return () =>
      panels.value.map((panel) =>
        h(PanelContextWrap as any, {
          key: panel.id,
          panel,
          hidden: !!(panel.keepDOM && !panel.visible),
        })
      );
  },
});
