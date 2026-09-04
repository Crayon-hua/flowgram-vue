<script setup lang="ts">
import { EditorRenderer, FixedLayoutEditorProvider, isFixedLayoutEditorReady } from './editor-bridge';
import { useEditorProps } from './composables/use-editor-props';

const editorProps = useEditorProps();
</script>

<template>
  <div v-if="!isFixedLayoutEditorReady" class="editor-stub">
    <h1>Fixed layout editor is still a stub</h1>
    <p>
      Animation demo is converted to Vue 3 + native CSS. Schema playback needs
      <code>@flowgram.ai/fixed-layout-editor</code> from <code>wt-editors</code>.
    </p>
  </div>
  <FixedLayoutEditorProvider v-else v-bind="editorProps">
    <EditorRenderer />
  </FixedLayoutEditorProvider>
</template>

<style>
html,
body,
#app {
  width: 100%;
  height: 100%;
  margin: 0;
}
</style>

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
