# CLI

`@flowgram-vue/cli` copies Vue SFCs from `@flowgram-vue/form-materials` into your app so you can change copy, CSS, and logic.

## Sync

```bash
pnpm dlx @flowgram-vue/cli@latest materials
```

Named material:

```bash
pnpm dlx @flowgram-vue/cli@latest materials components/variable-selector
```

Multi-select:

```bash
pnpm dlx @flowgram-vue/cli@latest materials --select-multiple
```

Files land in `src/form-materials/<type>/<name>`. The CLI walks `.ts` / `.vue` (script blocks only), rewrites `@/` imports, and treats `vue` as a peer.

Rewrite project imports to the copied path:

```bash
pnpm dlx @flowgram-vue/cli@latest materials components/variable-selector --refresh-project-imports
```

## Find used materials

```bash
pnpm dlx @flowgram-vue/cli@latest find-used-materials
```

## Bump versions

```bash
pnpm dlx @flowgram-vue/cli@latest update-version
```

## Scaffold

```bash
pnpm dlx @flowgram-vue/cli@latest create-app free-layout
```

Same Vue templates as `@flowgram-vue/create-app`: `free-layout` / `fixed-layout` / `vite` / `playground`.
