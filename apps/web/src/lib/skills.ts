import { RoleProfile as RoleProfileSchema } from "@lab/shared";

export const SKILL_NAMES = [
  "TypeScript",
  "JavaScript",
  "React",
  "Vue",
  "Vite",
  "Tailwind CSS",
  "Node.js",
  "Playwright",
  "Git",
  "SQL",
  "Docker",
  "REST API",
  "测试",
  "Pinia",
] as const;

export type SkillName = (typeof SKILL_NAMES)[number];

export function parseProfile(input: unknown) {
  const result = RoleProfileSchema.safeParse(input);
  if (result.success) return { ok: true as const, data: result.data };
  return {
    ok: false as const,
    issues: result.error.issues.map((i) => ({
      path: i.path.join("."),
      message: i.message,
    })),
  };
}

