<script setup lang="ts">
import {
  EditorRenderer,
  FreeLayoutEditorProvider,
  isFreeLayoutEditorReady,
} from '../src/editor/editor-bridge';
import { useEditorProps } from '../src/editor/composables/use-editor-props';

const editorProps = useEditorProps();
</script>

<template>
  <div v-if="!isFreeLayoutEditorReady" class="editor-stub">
    <h1>Free layout editor is still a stub</h1>
    <p>
      <code>demo-nuxt</code> replaces Next.js. The Nitro route
      <code>POST /api/runtime</code> is ready. Canvas needs
      <code>@flowgram.ai/free-layout-editor</code> from <code>wt-editors</code>.
    </p>
  </div>
  <FreeLayoutEditorProvider v-else v-bind="editorProps">
    <EditorRenderer class="mastra-workflow-editor" />
  </FreeLayoutEditorProvider>
</template>

<style scoped>
.editor-stub {
  display: grid;
  place-content: center;
  min-height: 100%;
  padding: 32px;
  font-family: ui-sans-serif, system-ui, sans-serif;
  text-align: center;
}
.mastra-workflow-editor {
  width: 100%;
  height: 100%;
}
</style>
