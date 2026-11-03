import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

/**
 * Vitest 只跑 src/ 下的单元测试。
 * e2e/ 是 Playwright 的测试，test() 由 playwright 自己调度，
 * 被 Vitest 收集会报 "Playwright Test did not expect test() to be called here"。
 */
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      include: ["src/**/*.test.ts"],
    },
  }),
);
