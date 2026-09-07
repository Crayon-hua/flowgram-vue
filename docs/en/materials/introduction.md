# Materials

`@flowgram-vue/form-materials` ships variable selectors, condition rows, assigns, JSON Schema editors, and code/prompt editors as **Vue SFCs + native HTML/CSS**. No Antd or Semi.

## From the package

```bash
pnpm add @flowgram-vue/form-materials
```

```ts
import { VariableSelector, JsonSchemaEditor } from '@flowgram-vue/form-materials'
```

## Copy sources

```bash
pnpm dlx @flowgram-vue/cli@latest materials
```

See [CLI](/en/guide/cli).

## By scenario

**IO**

- Inputs: `InputsValues`, `InputsValuesTree`
- Outputs: `JsonSchemaEditor`
- Output variables: `provideJsonSchemaOutputs`
- Validation: `validateFlowValue`

**Code / LLM**

- `CodeEditor` (Monaco Vue wrapper)
- `PromptEditor`, `PromptEditorWithVariables`

**Condition / assign**

- `ConditionRow`, `AssignRow`, `AssignRows`

**Variable pickers**

- `VariableSelector`, `DynamicValueInput`, `TypeSelector`

`form-antd-materials` is not ported. Monaco is the code editor only, not a general UI kit.
