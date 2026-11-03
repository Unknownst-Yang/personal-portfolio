/**
 * 站点内容 —— 全部改成你自己的
 * 改这一个文件就能更新整站文案，不用动组件
 */

export interface SkillGroup {
  title: string;
  items: { name: string; level: number }[];
}

export interface Project {
  title: string;
  summary: string;
  stack: string[];
  repo?: string;
  demo?: string;
  highlight: boolean;
}

export const site = {
  name: "你的名字",
  role: "前端工程师 / 在读学生",
  tagline: "把复杂的东西做得干净、可用、有质感。",
  intro: "TODO: 一句话说清你是谁、在做什么、擅长什么。控制在 40 字以内，别写形容词。",
  email: "your@example.com",
  github: "https://github.com/your-handle",
  location: "城市",
  availability: "2027 届 · 正在找前端实习",

  nav: [
    { label: "关于", href: "#about" },
    { label: "技能", href: "#skills" },
    { label: "项目", href: "#projects" },
    { label: "经历", href: "#experience" },
    { label: "联系", href: "#contact" },
  ],

  skillGroups: [
    {
      title: "前端",
      items: [
        { name: "TypeScript", level: 4 },
        { name: "React", level: 4 },
        { name: "Tailwind CSS", level: 4 },
        { name: "Vite", level: 4 },
        { name: "Vue", level: 3 },
      ],
    },
    {
      title: "工程化",
      items: [
        { name: "pnpm / Monorepo", level: 4 },
        { name: "Playwright", level: 3 },
        { name: "Vitest", level: 3 },
        { name: "Biome", level: 3 },
        { name: "Git", level: 4 },
      ],
    },
    {
      title: "AI 协作",
      items: [
        { name: "Codex", level: 4 },
        { name: "Claude Code", level: 3 },
        { name: "MCP", level: 3 },
        { name: "Prompt / 工作流设计", level: 3 },
      ],
    },
  ] as SkillGroup[],

  projects: [
    {
      title: "技能矩阵评估器",
      summary: "粘贴岗位 JD，模型反推技能要求；对比你的熟练度算出差距清单。",
      stack: ["React 19", "TypeScript", "Zod", "Tailwind 4", "Vitest"],
      repo: "https://github.com/your-handle/skill-matrix",
      highlight: true,
    },
    {
      title: "TODO: 第二个项目",
      summary: "TODO: 一句话说清它解决了什么问题、给谁用。",
      stack: [],
      highlight: false,
    },
  ] as Project[],

  timeline: [
    {
      period: "2026.09 - 至今",
      title: "TODO: 某项目 / 某团队",
      detail: "TODO: 你做了什么、量化结果是什么。",
    },
    {
      period: "2024.09 - 2026.06",
      title: "TODO: 学校 + 专业",
      detail: "TODO: 绩点、竞赛、相关课程。",
    },
  ],
};
