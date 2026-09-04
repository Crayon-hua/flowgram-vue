<script setup lang="ts">
import { EditorRenderer, FreeLayoutEditorProvider, isFreeLayoutEditorReady } from './editor-bridge';
import { useEditorProps } from './composables/use-editor-props';

const editorProps = useEditorProps();
</script>

<template>
  <div v-if="!isFreeLayoutEditorReady" class="editor-stub">
    <h1>Free layout editor is still a stub</h1>
    <p>
      Node-form demo is converted to Vue 3 (native input, no Semi). Canvas needs
      <code>@flowgram.ai/free-layout-editor</code> from <code>wt-editors</code>.
    </p>
  </div>
  <FreeLayoutEditorProvider v-else v-bind="editorProps">
    <div class="demo-free-container">
      <div class="demo-free-layout">
        <EditorRenderer class="demo-free-editor" />
      </div>
    </div>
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
</style>
