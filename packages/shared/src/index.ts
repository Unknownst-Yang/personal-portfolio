import { z } from "zod";

export * from "./jd";

/** 目标岗位画像：前端岗常见能力项 */
export const ROLE_PRESETS = [
  {
    role: "前端工程师（React）",
    skills: ["TypeScript", "React", "Vite", "Tailwind CSS", "Node.js", "Playwright", "Git"],
  },
  {
    role: "前端工程师（Vue）",
    skills: ["TypeScript", "Vue", "Vite", "Pinia", "Tailwind CSS", "Node.js", "Git"],
  },
  {
    role: "全栈工程师",
    skills: ["TypeScript", "React", "Node.js", "SQL", "Docker", "REST API", "测试", "Git"],
  },
] as const;

export type RolePreset = (typeof ROLE_PRESETS)[number];

/** 技能熟练度：1(入门) ~ 5(专家) */
export const SkillLevel = z
  .number()
  .int("熟练度必须是整数")
  .min(1, "熟练度最低 1")
  .max(5, "熟练度最高 5");

export const Skill = z.object({
  name: z.string().trim().min(1, "技能名不能为空"),
  level: SkillLevel,
});

export const RoleProfile = z.object({
  role: z.string().trim().min(1, "请填写目标岗位"),
  skills: z.array(Skill).min(1, "至少填写一项技能"),
});

export type Skill = z.infer<typeof Skill>;
export type RoleProfile = z.infer<typeof RoleProfile>;

/** 岗位要求技能的熟练度门槛，按岗位列表顺序递增 */
export const REQUIRED_LEVEL: Record<number, number> = {
  1: 2,
  2: 3,
  3: 4,
  4: 4,
  5: 5,
};

export interface GapItem {
  skill: string;
  have: number;
  need: number;
  missing: number;
}

export interface MatchReport {
  score: number;
  matched: number;
  total: number;
  gaps: GapItem[];
  strengths: string[];
}

/** 计算岗位匹配度：覆盖率 x 熟练度达成率 */
export function evaluate(profile: RoleProfile, preset: RolePreset): MatchReport {
  const required = preset.skills as readonly string[];
  const have = new Map(profile.skills.map((s) => [s.name.toLowerCase(), s.level]));

  let earned = 0;
  let possible = 0;
  const gaps: GapItem[] = [];
  const strengths: string[] = [];

  for (const [index, name] of required.entries()) {
    const need = REQUIRED_LEVEL[Math.min(index + 1, 5)] ?? 3;
    const level = have.get(name.toLowerCase()) ?? 0;
    possible += need;
    earned += Math.min(level, need);
    if (level >= need) {
      strengths.push(name);
    } else {
      gaps.push({ skill: name, have: level, need, missing: need - level });
    }
  }

  const score = possible === 0 ? 0 : Math.round((earned / possible) * 100);
  return { score, matched: strengths.length, total: required.length, gaps, strengths };
}
