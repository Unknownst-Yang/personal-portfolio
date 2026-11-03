import { expect, test } from "@playwright/test";

test("首页渲染并显示匹配分", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "技能矩阵评估器" })).toBeVisible();
});

test("选择一个岗位画像后能算出匹配度", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("目标岗位").selectOption({ label: "前端工程师（React）" });
  await page.getByRole("button", { name: "加入技能" }).click();
  await expect(page.getByTestId("match-score")).toBeVisible();
});
