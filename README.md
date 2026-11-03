# frontend-lab

前端工程化练习场。用一套现代工具链把一个真实的小应用跑通：**技能矩阵评估器**。

## 技术栈

| 工具            | 版本 | 用途                                            |
| --------------- | ---- | ----------------------------------------------- |
| pnpm            | 10.x | 包管理 + workspace                              |
| Turborepo       | 2.11 | monorepo 任务编排与缓存                         |
| TypeScript      | 7.0  | 全仓库严格类型                                  |
| Vite            | 8.3  | 构建与开发服务器                                |
| React           | 19.3 | UI 框架                                         |
| Tailwind CSS    | 4.3  | CSS-first 样式方案                              |
| shadcn 风格组件 | -    | `src/components/ui.tsx`（cva + tailwind-merge） |
| Zod             | 4.6  | 运行时 schema 校验                              |
| Biome           | 2.6  | Lint + Format（替代 ESLint + Prettier）         |
| Playwright      | 1.64 | E2E 测试（Chromium / Firefox / WebKit）         |
| Vitest          | 5.0  | 单元测试                                        |

## 目录结构

    frontend-lab/
    ├── apps/
    │   └── web/            # Vite + React 应用
    │       ├── e2e/        # Playwright 测试
    │       └── src/
    │           ├── components/ui.tsx   # shadcn 风格基础组件
    │           └── lib/skills.ts       # Zod 校验封装
    └── packages/
        └── shared/         # 跨包共享：schema + 匹配算法

## 命令

    pnpm install        # 安装依赖
    pnpm dev            # 启动开发服务器 (http://localhost:5173)
    pnpm build          # 构建全部
    pnpm typecheck      # 类型检查
    pnpm lint           # Biome 检查
    pnpm format         # Biome 自动格式化
    pnpm test           # 单元测试
    pnpm test:e2e       # E2E 测试 (会自己拉起 dev server)

## 学习路径建议

1. 先读 `packages/shared/src/index.ts` —— 理解 Zod schema 和纯函数如何被复用
2. 再读 `apps/web/src/App.tsx` —— 理解表单状态、派生数据 (`useMemo`) 和校验反馈
3. 改一个字段，试着用 **context7 MCP** 让 AI 查最新的 Zod / Tailwind 4 文档
4. 跑 `pnpm test:e2e`，看 Playwright 跨三个浏览器引擎跑通
5. 尝试把这个项目部署到 Vercel / Cloudflare Pages

## 下一步可以做什么

- 加 `vitest` 单元测试覆盖 `evaluate()`
- 用 `pnpm dlx shadcn@latest add ...` 引入真正的 shadcn 组件
- 加 `tanstack/react-query` + 一个真实 API
- 加 `turbo` 远程缓存（Vercel Remote Cache）
