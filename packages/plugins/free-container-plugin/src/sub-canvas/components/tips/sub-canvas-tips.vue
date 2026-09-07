<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type PropType, type VNode } from 'vue';

import { I18n } from '@flowgram-vue/i18n';

import { useControlTips } from './use-control';
import { isMacOS } from './is-mac-os';

function IconClose() {
  return h(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '16',
      height: '16',
      fill: 'none',
      viewBox: '0 0 16 16',
    },
    [
      h('path', {
        fill: '#060709',
        'fill-opacity': '0.5',
        d: 'M12.13 12.128a.5.5 0 0 0 .001-.706L8.71 8l3.422-3.423a.5.5 0 0 0-.001-.705.5.5 0 0 0-.706-.002L8.002 7.293 4.579 3.87a.5.5 0 0 0-.705.002.5.5 0 0 0-.002.705L7.295 8l-3.423 3.422a.5.5 0 0 0 .002.706c.195.195.51.197.705.001l3.423-3.422 3.422 3.422c.196.196.51.194.706-.001',
      }),
    ]
  );
}

export default defineComponent({
  name: 'SubCanvasTips',
  props: {
    tipText: {
      type: [String, Object] as PropType<string | VNode>,
      default: undefined,
    },
    neverRemindText: {
      type: [String, Object] as PropType<string | VNode>,
      default: undefined,
    },
  },
  setup(props) {
    const { visible, close, closeForever } = useControlTips();

    return () => {
      const displayContent =
        props.tipText || I18n.t('Hold {{key}} to drag node out', { key: isMacOS ? 'Cmd ⌘' : 'Ctrl' });

      if (!visible.value) {
        return null;
      }

      return h('div', { class: 'sub-canvas-tips' }, [
        h('div', { class: 'container' }, [
          h('div', { class: 'content' }, [
            typeof displayContent === 'string'
              ? h('p', { class: 'text' }, displayContent)
              : h('div', { class: 'custom-content' }, [displayContent]),
            h('div', { class: 'space', style: { width: '0px' } }),
          ]),
          h('div', { class: 'actions' }, [
            h(
              'p',
              { class: 'close-forever', onClick: closeForever },
              props.neverRemindText || I18n.t('Never Remind')
            ),
            h('div', { class: 'close', onClick: close }, [IconClose()]),
          ]),
        ]),
      ]);
    };
  },
});
</script>

<style>
.sub-canvas-tips {
  pointer-events: auto;
  position: absolute;
  top: 0;
  width: 100%;
  height: 28px;
}

.sub-canvas-tips .container {
  height: 100%;
  background-color: #e4e6f5;
  border-radius: 4px 4px 0 0;
}

.sub-canvas-tips .content {
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.sub-canvas-tips .text {
  font-size: 14px;
  font-weight: 400;
  font-style: normal;
  line-height: 20px;
  color: rgba(15, 21, 40, 82%);
  text-overflow: ellipsis;
}

.sub-canvas-tips .custom-content {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: rgba(15, 21, 40, 82%);
  overflow: hidden;
}

.sub-canvas-tips .space {
  width: 128px;
}

.sub-canvas-tips .actions {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  gap: 8px;
  align-items: center;
  height: 28px;
  padding: 0 16px;
}

.sub-canvas-tips .close-forever {
  cursor: pointer;
  padding: 0 3px;
  font-size: 12px;
  font-weight: 400;
  font-style: normal;
  line-height: 12px;
  color: rgba(32, 41, 69, 62%);
}

.sub-canvas-tips .close {
  display: flex;
  cursor: pointer;
  height: 100%;
  align-items: center;
}
</style>
