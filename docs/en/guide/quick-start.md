# Scaffold

`@flowgram-vue/create-app` generates a Vue 3 + Vite app.

## Create

```bash
pnpm dlx @flowgram-vue/create-app@latest
```

Or pass a template:

```bash
pnpm dlx @flowgram-vue/create-app@latest free-layout
```

Valid ids: `free-layout`, `fixed-layout`, `vite`, `playground`.

Next.js and legacy compatibility templates are gone; use `vite` or `apps/demo-nuxt` instead.

## Run

```bash
cd demo-free-layout
pnpm install
pnpm dev
```

## Templates

| Arg | Folder | Notes |
| --- | --- | --- |
| `free-layout` | `demo-free-layout` | Free layout with palette / minimap / history |
| `fixed-layout` | `demo-fixed-layout` | Fixed layout with adders |
| `vite` | `demo-vite` | Minimal free-layout Vite app |
| `playground` | `demo-playground` | Infinite canvas without flow nodes |

Sources live in `apps/create-app/templates/` and match `apps/demo-*`.
