<script setup lang="ts">
import { EditorRenderer, FreeLayoutEditorProvider, isFreeLayoutEditorReady } from './editor-bridge';
import { useEditorProps } from './composables/use-editor-props';
import Minimap from './components/minimap.vue';
import NodeAddPanel from './components/node-add-panel.vue';
import Tools from './components/tools.vue';

const editorProps = useEditorProps();
</script>

<template>
  <div v-if="!isFreeLayoutEditorReady" class="editor-stub">
    <h1>Free layout editor is still a stub</h1>
    <p>
      Converted Vue demo is ready. Canvas / pan-zoom / nodes / edges need
      <code>@flowgram.ai/free-layout-editor</code> from Wave 6 <code>wt-editors</code>.
    </p>
    <p>
      Until then run <code>pnpm --filter @flowgram.ai/playground-app dev</code> for a working
      PlaygroundVue canvas.
    </p>
  </div>
  <FreeLayoutEditorProvider v-else v-bind="editorProps">
    <div class="demo-free-container">
      <div class="demo-free-layout">
        <NodeAddPanel />
        <EditorRenderer class="demo-free-editor" />
      </div>
      <Tools />
      <Minimap />
    </div>
  </FreeLayoutEditorProvider>
</template>

<style scoped>
.editor-stub {
  box-sizing: border-box;
  display: grid;
  place-content: center;
  min-height: 100%;
  padding: 32px;
  font-family: ui-sans-serif, system-ui, sans-serif;
  text-align: center;
}

h1 {
  margin: 0 0 12px;
}

p {
  margin: 0 0 8px;
  color: #4b5563;
}

code {
  font-size: 0.9em;
}
</style>
