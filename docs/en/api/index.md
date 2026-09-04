# Packages

Names match upstream. Folders stay under `packages/canvas-engine|client|plugins|...`.

## Client

| Package | Role |
| --- | --- |
| `@flowgram.ai/free-layout-editor` | Free layout editor |
| `@flowgram.ai/fixed-layout-editor` | Fixed layout editor |
| `@flowgram.ai/editor` | Preset and shared components |
| `@flowgram.ai/playground-vue` | Vue Playground host (was playground-react) |

## Engine

| Package | Role |
| --- | --- |
| `@flowgram.ai/core` | Playground / Layer / Pipeline |
| `@flowgram.ai/document` | Document model |
| `@flowgram.ai/renderer` | Node and edge layers |
| `@flowgram.ai/form` / `form-core` / `node` | Form and node engine |
| `@flowgram.ai/variable-core` / `json-schema` | Variables and schema |
| `@flowgram.ai/runtime-js` / `runtime-nodejs` | Runtime |

## Materials

| Package | Role |
| --- | --- |
| `@flowgram.ai/form-materials` | Form materials (Vue + native controls) |
| `@flowgram.ai/fixed-semi-materials` | Fixed-layout adders (Semi removed) |
| `@flowgram.ai/coze-editor` | Monaco Vue code editor |
| `@flowgram.ai/type-editor` | Type editor |

Types export from each package `src/index.ts`. A full TypeDoc site is not generated in this wave.
