# Packages

Names match upstream. Folders stay under `packages/canvas-engine|client|plugins|...`.

## Client

| Package | Role |
| --- | --- |
| `@flowgram-vue/free-layout-editor` | Free layout editor |
| `@flowgram-vue/fixed-layout-editor` | Fixed layout editor |
| `@flowgram-vue/editor` | Preset and shared components |
| `@flowgram-vue/playground-vue` | Vue Playground host (was playground-react) |

## Engine

| Package | Role |
| --- | --- |
| `@flowgram-vue/core` | Playground / Layer / Pipeline |
| `@flowgram-vue/document` | Document model |
| `@flowgram-vue/renderer` | Node and edge layers |
| `@flowgram-vue/form` / `form-core` / `node` | Form and node engine |
| `@flowgram-vue/variable-core` / `json-schema` | Variables and schema |
| `@flowgram-vue/runtime-js` / `runtime-nodejs` | Runtime |

## Materials

| Package | Role |
| --- | --- |
| `@flowgram-vue/form-materials` | Form materials (Vue + native controls) |
| `@flowgram-vue/fixed-semi-materials` | Fixed-layout adders (Semi removed) |
| `@flowgram-vue/coze-editor` | Monaco Vue code editor |
| `@flowgram-vue/type-editor` | Type editor |

Types export from each package `src/index.ts`. A full TypeDoc site is not generated in this wave.
