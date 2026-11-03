import { extractJson, parseModelAnalysis } from "@lab/shared";
import { describe, expect, it } from "vitest";

describe("extractJson", () => {
  it("原样返回 JSON", () => {
    expect(extractJson('{"a":1}')).toBe('{"a":1}');
  });

  it("剥掉 ```json 代码块", () => {
    expect(extractJson('```json\n{"a":1}\n```')).toBe('{"a":1}');
  });

  it("容忍前后废话", () => {
    expect(extractJson('好的，结果如下：{"a":1} 希望有帮助')).toBe('{"a":1}');
  });

  it("没有 JSON 时返回 null", () => {
    expect(extractJson("完全不是 JSON")).toBeNull();
  });
});

describe("parseModelAnalysis", () => {
  const valid = {
    role: "前端工程师",
    skills: [{ name: "TypeScript", level: 4, reason: "JD 明确要求" }],
  };

  it("解析合法结构", () => {
    const result = parseModelAnalysis(JSON.stringify(valid));
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.role).toBe("前端工程师");
      expect(result.data.skills[0]?.name).toBe("TypeScript");
    }
  });

  it("模型带 markdown 包裹也能解析", () => {
    const result = parseModelAnalysis(`\`\`\`json\n${JSON.stringify(valid)}\n\`\`\``);
    expect(result.ok).toBe(true);
  });

  it("缺少 skills 时给出可读的错误", () => {
    const result = parseModelAnalysis(JSON.stringify({ role: "前端" }));
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.length).toBeGreaterThan(0);
      expect(result.issues[0]?.message).toBeTruthy();
    }
  });

  it("熟练度越界时报错", () => {
    const result = parseModelAnalysis(
      JSON.stringify({ role: "前端", skills: [{ name: "React", level: 9 }] }),
    );
    expect(result.ok).toBe(false);
  });

  it("完全不是 JSON 时不抛异常", () => {
    const result = parseModelAnalysis("抱歉，我无法完成这个请求");
    expect(result.ok).toBe(false);
  });
});
