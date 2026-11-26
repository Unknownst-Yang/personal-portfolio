/**
 * 站点内容集中在这个文件里。替换真实信息时不需要进入组件层。
 */

export interface NavigationItem {
  id: "about" | "projects" | "skills" | "future";
  label: string;
  index: string;
}

export interface SkillItem {
  name: string;
  level: number;
  note: string;
}

export interface SkillGroup {
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface Project {
  title: string;
  summary: string;
  challenge: string;
  stack: string[];
  year: string;
  repo?: string;
  demo?: string;
  highlight: boolean;
}

export interface TimelineItem {
  period: string;
  title: string;
  detail: string;
}

export interface FutureGoal {
  horizon: string;
  title: string;
  description: string;
}

export interface Honor {
  title: string;
  detail: string;
  kind: string;
}

export const site = {
  name: "杨羽轩",
  romanizedName: "YANG YUXUAN",
  role: "前端开发 / 交互开发",
  tagline: "把想法组织成清晰、可靠、值得停留的数字体验。",
  intro:
    "温州理工学院本科生，关注 React、Vue 与交互体验；能够熟练应用国内外大模型进行项目制作、调用 Skill 和查找素材资料。",
  email: "y69808803@qq.com",
  github: "https://github.com/Unknownst-Yang",
  location: "浙江 · 温州",
  availability: "本科在读 · 前端开发方向",
  nav: [
    { id: "about", label: "关于我", index: "01" },
    { id: "projects", label: "项目经历", index: "02" },
    { id: "skills", label: "技能栈", index: "03" },
    { id: "future", label: "未来规划", index: "04" },
  ] as NavigationItem[],

  profile: [
    { label: "当前身份", value: "本科生 / 前端开发方向" },
    { label: "所在学校", value: "温州理工学院" },
    { label: "关注方向", value: "React · Vue · UI 设计 · AI 应用" },
    { label: "GitHub", value: "Unknownst-Yang" },
  ],

  principles: [
    "先理解需求，再组织页面信息。",
    "让 AI 参与探索，但由自己完成判断和验收。",
    "设计、性能和工程质量需要同时成立。",
  ],

  honors: [
    {
      title: "校二等奖学金、校三等奖学金",
      detail: "在校期间获得两次校级奖学金",
      kind: "奖学金",
    },
    {
      title: "国才杯初级证书",
      detail: "英语能力认证",
      kind: "证书",
    },
    {
      title: "浙江省统计方案设计大赛 · 团队一等奖",
      detail: "使用 Python 对调查数据进行聚类分析，为统计方案提供数据支持",
      kind: "省级竞赛",
    },
    {
      title: "浙江省市场调研与分析大赛 · 团队一等奖",
      detail: "使用 Python 生成数据可视化效果，辅助调研结论表达与展示",
      kind: "省级竞赛",
    },
  ] as Honor[],

  skillGroups: [
    {
      title: "编程与前端",
      summary: "从编程基础到前端页面实现，持续积累可复用的开发经验。",
      items: [
        { name: "C", level: 4, note: "熟悉常用语法与基础编程实践" },
        { name: "Python", level: 4, note: "熟悉常用语法与基础脚本编写" },
        { name: "HTML", level: 3, note: "掌握页面结构与语义化标记" },
        { name: "CSS", level: 3, note: "掌握布局、响应式与视觉实现" },
        { name: "JavaScript", level: 1, note: "了解基础语法与页面交互逻辑" },
        { name: "Vue", level: 1, note: "了解 Vue 3 Composition API 基础" },
        { name: "React", level: 2, note: "在个人作品集网站中使用" },
        { name: "TypeScript", level: 2, note: "在个人作品集网站中使用" },
        { name: "Vite", level: 2, note: "用于前端项目开发与生产构建" },
      ],
    },
    {
      title: "工具与设计",
      summary: "用版本管理、设计工具和浏览器测试支撑页面交付。",
      items: [
        { name: "GitHub", level: 4, note: "熟悉仓库管理、代码托管与协作流程" },
        { name: "Figma", level: 2, note: "使用过 Figma 进行界面设计与素材整理" },
        { name: "UI 设计", level: 2, note: "关注版式、层级、配色与交互细节" },
        { name: "Playwright", level: 2, note: "用于桌面端与移动端页面交互验证" },
        { name: "pnpm", level: 2, note: "用于 monorepo 项目开发与依赖管理" },
      ],
    },
    {
      title: "AI 应用",
      summary: "把 AI 大模型纳入项目制作流程，同时保留人工判断与验证。",
      items: [
        { name: "国内外大模型", level: 5, note: "能够熟练应用国内外模型进行项目制作" },
        {
          name: "Codex / Claude Code",
          level: 4,
          note: "用于代码生成、调试、重构与技术方案比较",
        },
        { name: "Prompt / MCP / Skills", level: 3, note: "组织模型调用、工具连接与任务执行流程" },
        { name: "AI 辅助开发", level: 4, note: "用于需求拆解、代码生成、动效调整与问题排查" },
        {
          name: "GitHub 工作流优化",
          level: 3,
          note: "借鉴开源项目优化本地 AI 模型与开发工具链",
        },
      ],
    },
  ] as SkillGroup[],

  projects: [
    {
      title: "个人作品集网站",
      summary:
        "以黑白排版、动态玻璃材质和轻量交互为核心，构建用于展示个人信息、项目经历、技能与未来规划的单页作品集。",
      challenge: "在不牺牲可读性与移动端性能的前提下，让透明材质与动效真正参与信息层级。",
      stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Playwright"],
      year: "2026.11",
      repo: "https://github.com/Unknownst-Yang/personal-portfolio",
      highlight: true,
    },
    {
      title: "NEXTEK KAIROS（瞬衡）",
      summary:
        "面向制造企业运营管理的前端平台，将设备状态、产线进度、生产订单、报警和能耗数据汇总到统一工作台，并提供配套品牌官网。",
      challenge:
        "用统一信息架构同时承载品牌展示与实时运营页面，保持多页面导航、状态管理和数据可视化清晰。",
      stack: ["Vue 3", "Vue Router", "Pinia", "Element Plus", "ECharts", "SCSS"],
      year: "2026.06",
      repo: "https://github.com/Unknownst-Yang/CreativeSystem",
      highlight: false,
    },
  ] as Project[],

  timeline: [
    {
      period: "2026.11",
      title: "个人作品集网站",
      detail: "完成 React 19、TypeScript、Vite 页面开发，以及玻璃材质、交互验证与响应式适配。",
    },
    {
      period: "2026.06",
      title: "NEXTEK KAIROS（瞬衡）",
      detail: "构建制造企业设备、产线、订单、报警与能耗的一体化运营前端。",
    },
    {
      period: "本科在读",
      title: "温州理工学院",
      detail: "持续学习编程、前端开发、UI 设计与 AI 工具应用。",
    },
  ] as TimelineItem[],

  futureStatement:
    "我希望继续把前端页面做准确，也把交互、性能和工程习惯练扎实。未来会探索 AI 大模型如何更好地参与设计、开发和内容组织，同时坚持人工判断与结果验证。",

  futureGoals: [
    {
      horizon: "NOW",
      title: "完善个人作品与页面基础",
      description: "持续补充真实项目内容、交互细节和移动端体验，让作品集成为长期维护的个人档案。",
    },
    {
      horizon: "NEXT",
      title: "沉淀可复用的前端方法",
      description: "把组件组织、状态管理、响应式布局和浏览器验证整理成更稳定的开发流程。",
    },
    {
      horizon: "LONG",
      title: "探索 AI 辅助的交互体验",
      description: "研究 AI 大模型和 Skill 如何参与素材检索、需求拆解与产品制作，并保持结果可控。",
    },
  ] as FutureGoal[],
};
