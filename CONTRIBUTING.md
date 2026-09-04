# Contributing

## Git 提交规范

提交信息遵循 [Conventional Commits](https://www.conventionalcommits.org/)，格式为：

```
type(scope): 中文主语
```

完整约定（type 列表、中文 subject、示例与禁止项）见 [AGENTS.md](AGENTS.md) 的 **Git 提交规范**。摘要：

- `type`：`feat` / `fix` / `chore` / `docs` / `refactor` / `test` / `build` / `ci`
- subject 用中文祈使句，≤72 字符，不加句号
- 禁止英文-only subject（Vue、Playground、Layer 等专有名词可保留）
- 不要 `--no-verify`；不要 amend 别人的提交

校验最近一次提交：

```bash
pnpm commitlint
```
