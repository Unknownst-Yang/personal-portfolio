import type { JdAnalysis, SkillRequirement } from "@lab/shared";
import { useRef, useState } from "react";
import { analyzeJobDescription, LlmError } from "../lib/llm";
import { Badge, Button, Card } from "./ui";

const LEVEL_LABELS = ["", "了解", "会用", "熟练", "精通", "专家"] as const;

interface Props {
  onApplySkills: (skills: SkillRequirement[]) => void;
}

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string; detail?: string }
  | { status: "done"; analysis: JdAnalysis };

export function JdAnalyzer({ onApplySkills }: Props) {
  const [jd, setJd] = useState("");
  const [roleHint, setRoleHint] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });
  const abortRef = useRef<AbortController | null>(null);

  async function handleAnalyze() {
    if (jd.trim().length < 20) {
      setState({ status: "error", message: "岗位描述太短了", detail: "至少粘贴 20 个字再分析" });
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setState({ status: "loading" });

    try {
      const result = await analyzeJobDescription(jd, roleHint, controller.signal);
      if (result.ok) {
        setState({ status: "done", analysis: result.data });
      } else {
        setState({
          status: "error",
          message: "模型返回的数据没通过校验",
          detail: result.issues.map((i) => `${i.path || "根"}: ${i.message}`).join("; "),
        });
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error instanceof LlmError) {
        setState({ status: "error", message: error.message, detail: error.detail });
      } else {
        setState({ status: "error", message: "出错了", detail: String(error) });
      }
    } finally {
      abortRef.current = null;
    }
  }

  function cancel() {
    abortRef.current?.abort();
    setState({ status: "idle" });
  }

  return (
    <Card>
      <h2 className="mb-1 text-lg font-medium">AI 反推岗位要求</h2>
      <p className="mb-4 text-sm text-slate-600">
        粘贴一份真实 JD，模型会反推这个岗位看重哪些技能、需要达到什么熟练度。
      </p>

      <label className="mb-1 block text-sm text-slate-600" htmlFor="jd">
        岗位描述
      </label>
      <textarea
        id="jd"
        rows={9}
        value={jd}
        onChange={(e) => setJd(e.target.value)}
        placeholder="把招聘网站上的 JD 原文粘进来…"
        className="w-full resize-y rounded-lg border border-slate-300 bg-white p-3 font-mono text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
      />

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <div className="min-w-48 flex-1">
          <label className="mb-1 block text-sm text-slate-600" htmlFor="roleHint">
            岗位名（可选）
          </label>
          <input
            id="roleHint"
            value={roleHint}
            onChange={(e) => setRoleHint(e.target.value)}
            placeholder="例如：高级前端工程师"
            className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
          />
        </div>
        {state.status === "loading" ? (
          <Button variant="outline" onClick={cancel}>
            取消
          </Button>
        ) : (
          <Button onClick={handleAnalyze}>分析岗位要求</Button>
        )}
      </div>

      {state.status === "loading" ? (
        <p className="mt-4 text-sm text-slate-500">模型正在分析，通常 3-15 秒…</p>
      ) : null}

      {state.status === "error" ? (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3">
          <p className="text-sm font-medium text-red-800">{state.message}</p>
          {state.detail ? (
            <p className="mt-1 whitespace-pre-wrap text-xs text-red-700">{state.detail}</p>
          ) : null}
        </div>
      ) : null}

      {state.status === "done" ? (
        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-slate-600">
              解析出的岗位：
              <span className="font-medium text-slate-900">{state.analysis.role}</span>
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onApplySkills(state.analysis.skills)}
            >
              填入技能矩阵
            </Button>
          </div>
          <ul className="space-y-2">
            {state.analysis.skills.map((s) => (
              <li key={s.name} className="rounded-lg bg-slate-50 px-3 py-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium">{s.name}</span>
                  <Badge>{LEVEL_LABELS[s.level]}</Badge>
                </div>
                {s.reason ? <p className="mt-1 text-xs text-slate-500">{s.reason}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Card>
  );
}
