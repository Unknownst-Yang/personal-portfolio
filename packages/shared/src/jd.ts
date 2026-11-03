import { z } from "zod";

/** 模型返回的单条技能要求 */
export const SkillRequirement = z.object({
  name: z.string().trim().min(1, "技能名不能为空"),
  level: z.number().int("熟练度必须是整数").min(1, "熟练度最低 1").max(5, "熟练度最高 5"),
  reason: z.string().trim().default(""),
});

/** 模型整体返回结构 */
export const JdAnalysis = z.object({
  role: z.string().trim().min(1, "岗位名不能为空"),
  skills: z.array(SkillRequirement).min(1, "至少要解析出一项技能"),
});

export type SkillRequirement = z.infer<typeof SkillRequirement>;
export type JdAnalysis = z.infer<typeof JdAnalysis>;

export const JD_MAX_LENGTH = 8000;

/** 构造让模型输出结构化 JSON 的提示词 */
export function buildAnalyzePrompt(
  jd: string,
  roleHint = "",
): {
  system: string;
  user: string;
} {
  const system = [
    "你是一位资深前端技术负责人，负责分析岗位描述(JD)并反推候选人需要具备的技能。",
    "",
    "输出要求：",
    "- 只输出 JSON，不要任何解释文字、不要 Markdown 代码块",
    '- JSON 结构：{"role": string, "skills": [{"name": string, "level": number, "reason": string}]}',
    "- level 表示该岗位期望的熟练度：1=了解 2=会用 3=熟练 4=精通 5=专家",
    "- skills 数量控制在 6-12 项，只保留真正影响面试与产出的技能",
    "- name 使用业界通用叫法（如 TypeScript、React、Tailwind CSS、Node.js、Vite、Playwright）",
    "- reason 用一句话说明该项要求在 JD 中的依据",
  ].join("\n");

  const user = [
    roleHint ? `候选岗位：${roleHint}` : "",
    "岗位描述如下：",
    "-----",
    jd.trim(),
    "-----",
    "请输出 JSON。",
  ]
    .filter(Boolean)
    .join("\n");

  return { system, user };
}

/** 从模型输出里抠出 JSON —— 容错处理 ```json 包裹和前后废话 */
export function extractJson(raw: string): string | null {
  const text = raw.trim();
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced?.[1] ?? text;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  return candidate.slice(start, end + 1);
}

export type ParseResult =
  | { ok: true; data: JdAnalysis }
  | { ok: false; issues: { path: string; message: string }[] };

/** 解析并校验模型的输出 */
export function parseModelAnalysis(raw: string): ParseResult {
  const json = extractJson(raw);
  if (!json) {
    return { ok: false, issues: [{ path: "", message: "模型没有返回可解析的 JSON" }] };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return { ok: false, issues: [{ path: "", message: "模型返回的 JSON 格式不合法" }] };
  }

  const result = JdAnalysis.safeParse(parsed);
  if (result.success) {
    return {
      ok: true,
      data: {
        ...result.data,
        skills: result.data.skills.map((s) => ({
          ...s,
          name: s.name.slice(0, 40),
          reason: s.reason.slice(0, 200),
        })),
      },
    };
  }

  return {
    ok: false,
    issues: result.error.issues.map((i) => ({
      path: i.path.join("."),
      message: i.message,
    })),
  };
}
