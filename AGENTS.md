# frontend-lab —— 给 AI 的项目规则

> 每次让 AI 动手前先读这个文件和 `DESIGN.md`。读文件比读聊天历史便宜两个数量级。

## 这是什么

一个 pnpm monorepo，用来练前端工程化 + 放个人作品集。

- `apps/web` —— 技能矩阵评估器（练习场：Zod 校验 + AI 反推 JD）
- `apps/site` —— 个人网站（作品）
- `packages/shared` —— 跨包共享：schema、匹配算法

## 常用命令（在仓库根目录跑）

    pnpm dev          # turbo 起所有 dev server
    pnpm build        # 构建
    pnpm typecheck    # 类型检查
    pnpm lint         # Biome 检查
    pnpm format       # Biome 自动格式化
    pnpm test         # 单元测试（vitest）
    pnpm test:e2e     # E2E（playwright）

## 代码规范（Biome 强制，别手动绕过）

- 缩进 2 空格，行宽 100，双引号，分号
- 禁止 `any`；TS 开了 `noUncheckedIndexedAccess`，索引访问要判空
- 组件 props 一律显式写类型

## Git 提交规范（重要，别攒着一次全交）

**粒度：一条 commit = 一件「能独立构建起来的事」。**

- 不要把好几天的改动压成一个大 commit —— 出事无法二分定位，面试官看 git log 也读不出过程
- 也不要每改一行就提交 —— 50 个 `fix typo` 反而说明不会用 git
- 判断标准：这条 commit 单独 checkout 出来，`pnpm build` 能过吗？能过才提交
- 大改动拆成序列：骨架 → 功能 → 特效 → 测试 → 文档，每条独立成立

**信息格式：Conventional Commits。**

    feat(site): 新功能        fix(site): 修 bug        docs: 文档
    refactor(web): 重构       test(web): 补测试        chore: 工具链杂务

**提交前四道闸门，全绿才允许提交：**

    pnpm lint        # 代码规范
    pnpm typecheck   # 类型
    pnpm test        # 单元测试
    pnpm build       # 构建
    # 第五道：浏览器控制台必须 0 错误
    #   cd apps\web; node shot.cjs http://localhost:5174/ .shots

**分支：**

- `master` 永远保持「clone 下来就能跑」，别在主分支上做半成品
- 试验性改动开 `feat/xxx` 分支，做完合并回去
- 已推送的历史不要用 `force push` 改写

**提交信息要写「为什么」，不是「改了什么」** —— 改了什么 git 自己会显示。

## 硬性约束

- **不要动 `C:\Program Files\dotnet`** —— 动过它导致 Watt Toolkit 启动失败（它要 .NET 9 运行时）
- **不要动 `D:\考试素材`、`D:\科研`** 下的任何文件
- **不要把 API key 写进代码或提交** —— 一律走 `.env.local`（已在 .gitignore）
- 改系统级配置（PATH、注册表、Program Files）前先说明理由并征得同意
- 移动或重命名任何程序目录后，**顺手检查桌面/开始菜单快捷方式的指向**

## 加新 app 的流程

1. `apps/<名字>/` 建目录，照抄 `apps/site/package.json` 的结构
2. 根 `pnpm-workspace.yaml` 已含 `apps/*`，不用改
3. 跑 `pnpm install` 让 workspace 链接上
4. 根 `package.json` 不用加脚本（turbo 自动发现）

## 工作方式

- 动手前先读 `DESIGN.md`，设计相关改动必须同步更新它
- 一次只做一件事，做完给可验证的结果（构建产物、测试结果）
- 不确定的地方问，不要替用户猜设计
