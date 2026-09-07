# Fixed-layout E2E

Playwright 套件，对着 Vue `demo-fixed-layout-simple`（`:5177`）跑。覆盖画布渲染、节点预览/插入、节点与分支拖拽。选择器已改成 Vue 原生 DOM（无 Semi / React）。

源仓 `drawer` / `testrun` / `validate` / `variable` 依赖 Semi 与完整 demo 工具栏，本期不迁。

## 怎么跑

在仓库根目录：

```bash
pnpm install
pnpm --filter @flowgram-vue/e2e-fixed-layout exec playwright install chromium
pnpm --filter @flowgram-vue/e2e-fixed-layout e2e:test
```

若 `:5177` 已被占用，可指定端口：

```bash
# PowerShell
$env:E2E_PORT='4177'; pnpm --filter @flowgram-vue/e2e-fixed-layout e2e:test
```

调试 / 更新截图：

```bash
pnpm --filter @flowgram-vue/e2e-fixed-layout e2e:debug
pnpm --filter @flowgram-vue/e2e-fixed-layout e2e:update-screenshot
```
