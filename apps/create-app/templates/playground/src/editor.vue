<script setup lang="ts">
import { Command, PlaygroundVue, PlaygroundVueContent } from '@flowgram-vue/playground-vue';
import type { PlaygroundVueProps } from '@flowgram-vue/playground-vue';

import DragableCard from './components/dragable-card.vue';
import PlaygroundTools from './components/playground-tools.vue';
import StaticCard from './components/static-card.vue';

import '@flowgram-vue/playground-vue/index.css';

defineProps<{ className?: string }>();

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
  <div :class="className" class="demo-playground">
    <PlaygroundVue v-bind="playgroundProps">
      <PlaygroundVueContent>
        <StaticCard />
        <DragableCard />
      </PlaygroundVueContent>
      <PlaygroundTools />
    </PlaygroundVue>
  </div>
</template>

<style scoped>
.demo-playground {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
