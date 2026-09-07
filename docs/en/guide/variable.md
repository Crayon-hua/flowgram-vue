# Variable

The variable engine adds scope constraints, structure inspection, and type inference for data flowing between nodes.

## Concepts

- **Scope chain** — downstream sees upstream outputs, not siblings or downstream
- **AST / JSON Schema** — variable shape; selectors filter by type
- **Consume** — form materials insert paths from the scope

## Plugin

Editor presets already register variable plugins. Custom playgrounds should add `@flowgram-vue/variable-plugin` explicitly.

## Materials

From `@flowgram-vue/form-materials`:

- `VariableSelector`
- `provideJsonSchemaOutputs`
- `autoRenameRef`

For source-level edits, [sync Vue SFCs with the CLI](/en/guide/cli).
