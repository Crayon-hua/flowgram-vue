<script setup lang="ts">
import { EditorRenderer, FixedLayoutEditorProvider } from '@flowgram-vue/fixed-layout-editor';
import '@flowgram-vue/fixed-layout-editor/index.css';

import { useEditorProps } from './composables/use-editor-props';

const editorProps = useEditorProps();
</script>

<template>
  <FixedLayoutEditorProvider v-bind="editorProps">
    <div class="demo-editor-root">
      <EditorRenderer class="demo-editor-canvas" />
    </div>
  </FixedLayoutEditorProvider>
</template>

<style scoped>
.demo-editor-root {
  position: absolute;
  inset: 0;
}
.demo-editor-canvas {
  width: 100%;
  height: 100%;
}
</style>
