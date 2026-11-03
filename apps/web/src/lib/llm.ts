import { buildAnalyzePrompt, type ParseResult, parseModelAnalysis } from "@lab/shared";

export interface LlmConfig {
  baseUrl: string;
  apiKey: string;
  model: string;
}

/** 从 Vite 环境变量读取配置 */
export function readLlmConfig(): LlmConfig | null {
  const env = import.meta.env;
  const baseUrl = (env.VITE_LLM_BASE_URL ?? "").replace(/\/+$/, "");
  const apiKey = env.VITE_LLM_API_KEY ?? "";
  const model = env.VITE_LLM_MODEL ?? "";
  if (!baseUrl || !apiKey || !model) return null;
  return { baseUrl, apiKey, model };
}

export class LlmError extends Error {
  constructor(
    message: string,
    readonly detail?: string,
  ) {
    super(message);
    this.name = "LlmError";
  }
}

/** 调用 OpenAI 兼容的 chat/completions，让模型输出技能要求 */
export async function analyzeJobDescription(
  jd: string,
  roleHint: string,
  signal: AbortSignal,
): Promise<ParseResult> {
  const config = readLlmConfig();
  if (!config) {
    throw new LlmError(
      "还没有配置模型接口",
      "请复制 .env.example 为 .env.local，填入 VITE_LLM_BASE_URL / VITE_LLM_API_KEY / VITE_LLM_MODEL 后重启开发服务器",
    );
  }

  const { system, user } = buildAnalyzePrompt(jd, roleHint);

  let response: Response;
  try {
    response = await fetch(`${config.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
      signal,
    });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new LlmError("请求模型接口失败", String(error));
  }

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new LlmError(`模型接口返回 ${response.status}`, body.slice(0, 300));
  }

  const payload = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = payload.choices?.[0]?.message?.content ?? "";
  if (!content.trim()) {
    throw new LlmError("模型没有返回内容");
  }

  return parseModelAnalysis(content);
}
