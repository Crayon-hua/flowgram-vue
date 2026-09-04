<script setup lang="ts">
import { EditorRenderer, FreeLayoutEditorProvider, isFreeLayoutEditorReady } from './editor-bridge';
import { useEditorProps } from './composables/use-editor-props';

const editorProps = useEditorProps();
</script>

<template>
  <div v-if="!isFreeLayoutEditorReady" class="editor-stub">
    <h1>Free layout editor is still a stub</h1>
    <p>
      Vue demo structure is converted (native CSS, no Semi). Full canvas needs
      <code>@flowgram.ai/free-layout-editor</code> from Wave 6 <code>wt-editors</code>.
    </p>
    <p>Until then run <code>pnpm --filter @flowgram.ai/playground-app dev</code>.</p>
  </div>
  <FreeLayoutEditorProvider v-else v-bind="editorProps">
    <div class="demo-editor-root">
      <EditorRenderer class="demo-editor-canvas" />
    </div>
  </FreeLayoutEditorProvider>
</template>

<style scoped>
.editor-stub,
.demo-editor-root {
  position: absolute;
  inset: 0;
}
.editor-stub {
  display: grid;
  place-content: center;
  padding: 32px;
  font-family: ui-sans-serif, system-ui, sans-serif;
  text-align: center;
}
.demo-editor-canvas {
  width: 100%;
  height: 100%;
}
</style>
