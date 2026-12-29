# 「死了么」 (`sileme`)

移动端优先的生命规划与身后事服务平台：默认以轻松诙谐降低生死话题的心理门槛，同时内置「正经版」设置开关，一键隐藏娱乐内容，转为素雅克制的实用工具。

## 仓库结构

- [`sileme-app/`](./sileme-app/) — 当前 Web 应用原型（React 18 + TypeScript + Vite 6 + Tailwind CSS v3，部署至 Cloudflare Workers）
- [`docs/`](./docs/) — 现行系统架构与产品文档（[`architecture.md`](./docs/architecture.md)、[`product-guide.md`](./docs/product-guide.md)）
- [`.agents/notes/`](./.agents/notes/) — 架构决策记录与跨端路线提案（Web → 微信小程序 → 原生 App）
- [`supabase/`](./supabase/) — 待接入的 PostgreSQL 建表迁移基线
- [`AGENTS.md`](./AGENTS.md) — AI 协作与工程校验规范

## 快速开始

需要 Node.js 20+ 与 `pnpm` 10+：

```bash
cd sileme-app
pnpm install
pnpm dev
```

## 常用验证命令

```bash
pnpm --dir sileme-app run check        # 类型检查 + ESLint + doc-sync 文档/路由/SQL 校验
pnpm --dir sileme-app run build:prod   # 生产构建
pnpm --dir sileme-app run test:smoke   # Playwright 无头冒烟测试（默认版 + 正经版）
```
