<script setup lang="ts">
import { EditorRenderer, FreeLayoutEditorProvider } from '@flowgram-vue/free-layout-editor';
import '@flowgram-vue/free-layout-editor/index.css';

import { useEditorProps } from './composables/use-editor-props';

const editorProps = useEditorProps();
</script>

<template>
  <FreeLayoutEditorProvider v-bind="editorProps">
    <div class="demo-editor-root">
      <EditorRenderer class="demo-editor-canvas" />
    </div>
  </FreeLayoutEditorProvider>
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
