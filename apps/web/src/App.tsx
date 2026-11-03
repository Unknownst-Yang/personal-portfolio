import {
  evaluate,
  ROLE_PRESETS,
  type RolePreset,
  type Skill,
  type SkillRequirement,
} from "@lab/shared";
import { useMemo, useState } from "react";
import { JdAnalyzer } from "./components/JdAnalyzer";
import { Badge, Button, Card, cn, Input, Progress } from "./components/ui";
import { parseProfile, SKILL_NAMES } from "./lib/skills";

const LEVEL_LABELS = ["", "入门", "熟悉", "熟练", "精通", "专家"] as const;

export default function App() {
  const [tab, setTab] = useState<"manual" | "jd">("manual");
  const [presetIndex, setPresetIndex] = useState(0);
  const [role, setRole] = useState("");
  const [skillName, setSkillName] = useState<string>("TypeScript");
  const [level, setLevel] = useState(3);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [error, setError] = useState<string | null>(null);

  const preset = ROLE_PRESETS[presetIndex] as RolePreset;

  const report = useMemo(() => {
    const parsed = parseProfile({ role: role || preset.role, skills });
    if (!parsed.ok) return null;
    return evaluate(parsed.data, preset);
  }, [role, skills, preset]);

  function addSkill() {
    const next = [...skills, { name: skillName, level }];
    const parsed = parseProfile({ role: role || preset.role, skills: next });
    if (!parsed.ok) {
      setError(parsed.issues[0]?.message ?? "输入不合法");
      return;
    }
    setError(null);
    setSkills(parsed.data.skills);
  }

  function removeSkill(name: string) {
    setSkills((prev) => prev.filter((s) => s.name !== name));
  }

  function applyJdSkills(requirements: SkillRequirement[]) {
    setSkills(requirements.map((r) => ({ name: r.name, level: r.level })));
    setTab("manual");
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">技能矩阵评估器</h1>
        <p className="mt-2 text-sm text-slate-600">
          用 Zod 校验输入，计算你的技能与目标岗位的匹配度，并给出补齐建议。
        </p>
      </header>

      <div className="mb-6 flex gap-1 border-b border-slate-200">
        {(
          [
            ["manual", "手动录入"],
            ["jd", "AI 反推岗位要求"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={cn(
              "-mb-px border-b-2 px-4 py-2 text-sm font-medium transition",
              tab === key
                ? "border-slate-900 text-slate-900"
                : "border-transparent text-slate-500 hover:text-slate-800",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "jd" ? (
        <JdAnalyzer onApplySkills={applyJdSkills} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="mb-4 text-lg font-medium">1. 选择目标岗位</h2>
            <label className="mb-1 block text-sm text-slate-600" htmlFor="role">
              目标岗位
            </label>
            <select
              id="role"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-slate-900"
              value={presetIndex}
              onChange={(e) => {
                setPresetIndex(Number(e.target.value));
                setRole("");
              }}
            >
              {ROLE_PRESETS.map((p, i) => (
                <option key={p.role} value={i}>
                  {p.role}
                </option>
              ))}
            </select>

            <h2 className="mt-8 mb-4 text-lg font-medium">2. 录入你的技能</h2>
            <div className="flex flex-wrap gap-2">
              {SKILL_NAMES.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSkillName(name)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs transition",
                    skillName === name
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
                  )}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-end gap-3">
              <div className="flex-1">
                <label className="mb-1 block text-sm text-slate-600" htmlFor="skill">
                  技能名
                </label>
                <Input
                  id="skill"
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-slate-600" htmlFor="level">
                  熟练度
                </label>
                <select
                  id="level"
                  className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-slate-900"
                  value={level}
                  onChange={(e) => setLevel(Number(e.target.value))}
                >
                  {LEVEL_LABELS.slice(1).map((label, i) => (
                    <option key={label} value={i + 1}>
                      {i + 1} - {label}
                    </option>
                  ))}
                </select>
              </div>
              <Button onClick={addSkill}>加入技能</Button>
            </div>

            {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

            {skills.length > 0 ? (
              <ul className="mt-5 space-y-2">
                {skills.map((s) => (
                  <li
                    key={s.name}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
                  >
                    <span className="text-sm">
                      {s.name} <span className="text-slate-500">({LEVEL_LABELS[s.level]})</span>
                    </span>
                    <button
                      type="button"
                      className="text-xs text-slate-400 hover:text-red-600"
                      onClick={() => removeSkill(s.name)}
                    >
                      移除
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </Card>

          <Card>
            <h2 className="mb-4 text-lg font-medium">3. 匹配结果</h2>
            {report ? (
              <>
                <div className="mb-2 flex items-end justify-between">
                  <span className="text-sm text-slate-600">
                    命中 {report.matched}/{report.total} 项要求
                  </span>
                  <span data-testid="match-score" className="text-4xl font-semibold tabular-nums">
                    {report.score}
                    <span className="text-lg text-slate-400">/100</span>
                  </span>
                </div>
                <Progress value={report.score} />

                <h3 className="mt-8 mb-3 text-sm font-medium text-slate-700">已达成的优势</h3>
                <div className="flex flex-wrap gap-2">
                  {report.strengths.length === 0 ? (
                    <span className="text-sm text-slate-400">暂无</span>
                  ) : (
                    report.strengths.map((s) => (
                      <Badge key={s} className="bg-emerald-50 text-emerald-700">
                        {s}
                      </Badge>
                    ))
                  )}
                </div>

                <h3 className="mt-8 mb-3 text-sm font-medium text-slate-700">待补齐</h3>
                <ul className="space-y-2">
                  {report.gaps.length === 0 ? (
                    <li className="text-sm text-slate-400">全部达标，保持住</li>
                  ) : (
                    report.gaps.map((g) => (
                      <li key={g.skill} className="flex items-center justify-between text-sm">
                        <span>{g.skill}</span>
                        <span className="text-slate-500">
                          当前 {g.have} / 需要 {g.need}
                        </span>
                      </li>
                    ))
                  )}
                </ul>
              </>
            ) : (
              <p className="text-sm text-slate-400">录入至少一项技能后显示匹配结果。</p>
            )}
          </Card>
        </div>
      )}
    </main>
  );
}
