/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, onBeforeUnmount, ref, type PropType, type VNode } from 'vue';

export interface ResizeBarProps {
  size: number;
  direction?: 'vertical' | 'horizontal';
  onResize: (w: number) => void;
}

const ResizeBarInner = defineComponent({
  name: 'ResizeBar',
  props: {
    size: { type: Number, required: true },
    direction: { type: String as PropType<'vertical' | 'horizontal'>, default: undefined },
    onResize: { type: Function as PropType<(w: number) => void>, required: true },
  },
  setup(props) {
    const currentPoint = ref<number | null>(null);
    const isDragging = ref(false);
    const isHovered = ref(false);
    const isVertical = () => props.direction === 'vertical';

    const onMouseMove = (e: MouseEvent) => {
      const delta = currentPoint.value! - (isVertical() ? e.clientX : e.clientY);
      props.onResize(props.size + delta);
    };

    const onMouseUp = () => {
      currentPoint.value = null;
      document.body.removeEventListener('mouseup', onMouseUp);
      document.body.removeEventListener('mousemove', onMouseMove);
      isDragging.value = false;
    };

    onBeforeUnmount(() => {
      document.body.removeEventListener('mouseup', onMouseUp);
      document.body.removeEventListener('mousemove', onMouseMove);
    });

    return () =>
      h(
        'div',
        {
          onMousedown: (e: MouseEvent) => {
            currentPoint.value = isVertical() ? e.clientX : e.clientY;
            e.stopPropagation();
            e.preventDefault();
            isDragging.value = true;
            document.body.addEventListener('mouseup', onMouseUp);
            document.body.addEventListener('mousemove', onMouseMove);
          },
          onMouseenter: () => {
            isHovered.value = true;
          },
          onMouseleave: () => {
            isHovered.value = false;
          },
          style: {
            position: 'absolute',
            top: '0',
            left: '0',
            zIndex: 999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'auto',
            ...(isVertical()
              ? {
                  cursor: 'ew-resize',
                  height: '100%',
                  marginLeft: '-5px',
                  width: '10px',
                }
              : {
                  cursor: 'ns-resize',
                  width: '100%',
                  marginTop: '-5px',
                  height: '10px',
                }),
          },
        },
        [
          h('div', {
            style: {
              ...(isVertical()
                ? {
                    width: '3px',
                    height: '100%',
                  }
                : {
                    height: '3px',
                    width: '100%',
                  }),
              backgroundColor:
                isDragging.value || isHovered.value ? 'var(--g-playground-line)' : 'transparent',
            },
          }),
        ]
      );
  },
});

export function ResizeBar(props: ResizeBarProps): VNode {
  return h(ResizeBarInner, props);
}
