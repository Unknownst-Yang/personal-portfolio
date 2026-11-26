# YANG YUXUAN · Personal Portfolio

杨羽轩的个人前端作品集与技术练习仓库，使用 pnpm monorepo 组织个人网站、前端练习应用和共享代码。

- **个人作品集**：[Unknownst-Yang/personal-portfolio](https://github.com/Unknownst-Yang/personal-portfolio)
- **GitHub 主页**：[Unknownst-Yang](https://github.com/Unknownst-Yang)
- **邮箱**：[y69808803@qq.com](mailto:y69808803@qq.com)

## 项目结构

```text
frontend-lab/
├── apps/
│   ├── site/       # React 19 个人作品集
│   └── web/        # 技能矩阵评估器练习项目
├── packages/
│   └── shared/     # Zod schema 与共享匹配算法
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## 个人作品集

`apps/site` 是当前主作品，采用 React 19、TypeScript、Vite、Tailwind CSS 与 Playwright：

- 四段式固定导航与章节自动高亮
- 黑白灰单色视觉、动态玻璃材质与滚动渐显
- 指针倾斜、果冻形变和层叠折射效果
- 技能分类切换与移动端响应式布局
- 减少动效适配及浏览器交互验证

## 其他项目

- [NEXTEK KAIROS（瞬衡）](https://github.com/Unknownst-Yang/CreativeSystem)：面向制造企业运营管理的前端平台，集中呈现设备、产线、订单、报警和能耗数据。

## 技术栈

| 分类        | 技术                                               |
| ----------- | -------------------------------------------------- |
| 前端        | React 19、Vue 3、TypeScript、JavaScript、HTML、CSS |
| 构建与状态  | Vite、Vue Router、Pinia、Tailwind CSS              |
| UI 与可视化 | Element Plus、ECharts、SCSS、Figma                 |
| 工程与测试  | pnpm、Turborepo、Biome、Vitest、Playwright         |
| AI 应用     | AI 大模型辅助开发、Skill 调用、素材与资料检索      |

## 本地运行

```bash
pnpm install
pnpm dev
```

个人网站默认运行在 `http://localhost:5174`。

## 质量检查

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm --filter @lab/site test:e2e
```
