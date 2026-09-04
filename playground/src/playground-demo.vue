<script setup lang="ts">
/**
 * First usable Wave 6 canvas: PlaygroundVue is already welded.
 * Free-layout node/edge editing lives in apps/demo-free-layout-simple and needs
 * @flowgram.ai/free-layout-editor from the parallel wt-editors worktree.
 */
import { Command, PlaygroundVue, PlaygroundVueContent } from '@flowgram.ai/playground-vue';
import type { PlaygroundVueProps } from '@flowgram.ai/playground-vue';

import DragableCard from './components/dragable-card.vue';
import PlaygroundTools from './components/playground-tools.vue';
import StaticCard from './components/static-card.vue';

import '@flowgram.ai/playground-vue/index.css';

const playgroundProps: PlaygroundVueProps = {
  background: true,
  playground: {
    ineractiveType: 'PAD',
  },
  shortcuts(registry, ctx) {
    registry.addHandlers(
      {
        commandId: Command.Default.ZOOM_IN,
        shortcuts: ['meta =', 'ctrl ='],
        execute: () => {
          ctx.playground.config.zoomin();
        },
      },
      {
        commandId: Command.Default.ZOOM_OUT,
        shortcuts: ['meta -', 'ctrl -'],
        execute: () => {
          ctx.playground.config.zoomout();
        },
      }
    );
  },
};
</script>

<template>
  <div class="playground-root">
    <PlaygroundVue v-bind="playgroundProps">
      <PlaygroundVueContent>
        <StaticCard />
        <DragableCard />
      </PlaygroundVueContent>
      <PlaygroundTools />
    </PlaygroundVue>
    <p class="hint">
      画布可平移缩放。自由布局节点/连线见
      <code>apps/demo-free-layout-simple</code>
      （依赖 <code>@flowgram.ai/free-layout-editor</code>，并行 wt-editors 焊完后可用）。
    </p>
  </div>
</template>

<style scoped>
.playground-root {
  position: relative;
  width: 100%;
  height: 100%;
}

.hint {
  position: absolute;
  left: 16px;
  top: 16px;
  z-index: 20;
  max-width: 520px;
  margin: 0;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  color: #374151;
  font: 13px/1.45 ui-sans-serif, system-ui, sans-serif;
}

code {
  font-size: 12px;
}
</style>
