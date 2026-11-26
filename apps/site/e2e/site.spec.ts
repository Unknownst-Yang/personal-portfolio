import { expect, test } from "@playwright/test";

const SECTIONS = ["关于我", "项目经历", "技能栈", "未来规划"] as const;

test("renders the four required sections in navigation order", async ({ page }) => {
  await page.goto("/");

  const navigation = page.getByRole("navigation", { name: "主要导航" });
  const links = navigation.getByRole("link");

  await expect(links).toHaveCount(SECTIONS.length);

  for (const [index, label] of SECTIONS.entries()) {
    await expect(links.nth(index)).toHaveAccessibleName(label);
  }

  await expect(page.getByRole("heading", { level: 2, name: "项目经历" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "技能栈" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "未来规划" })).toBeVisible();
});

test("updates the fixed navigation when a visitor jumps to another section", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "主要导航" })
    .getByRole("link", {
      name: "项目经历",
    })
    .click();

  await expect(page.locator("#projects")).toBeInViewport();
  await expect(
    page.getByRole("navigation", { name: "主要导航" }).getByRole("link", {
      name: "项目经历",
    }),
  ).toHaveAttribute("aria-current", "page");
});

test("keeps the page inside the mobile viewport", async ({ page }) => {
  await page.goto("/");

  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));

  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
  await expect(page.getByRole("navigation", { name: "主要导航" })).toBeVisible();
});

test("switches the visible skill group", async ({ page }) => {
  await page.goto("/");

  const toolsTab = page.getByRole("tab", { name: "工具与设计" });
  await toolsTab.click();

  await expect(toolsTab).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("用版本管理、设计工具和浏览器测试");
  await expect(page.getByRole("tabpanel")).toContainText("Playwright");
});

test("tilts a glass panel in response to pointer movement", async ({ page }) => {
  await page.goto("/");

  const panel = page.locator(".project-panel").first();
  await panel.scrollIntoViewIfNeeded();
  await panel.hover({ position: { x: 120, y: 90 } });

  await expect
    .poll(() => panel.evaluate((element) => getComputedStyle(element).getPropertyValue("--tilt-x")))
    .not.toBe("");
  await expect
    .poll(() => panel.evaluate((element) => getComputedStyle(element).getPropertyValue("--tilt-y")))
    .not.toBe("0deg");
});

test("shows the owner profile and project repository links", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("杨羽轩");
  await expect(page.locator('a[href="https://github.com/Unknownst-Yang"]').first()).toBeVisible();
  await expect(
    page.locator('a[href="https://github.com/Unknownst-Yang/personal-portfolio"]'),
  ).toBeVisible();
  await expect(
    page.locator('a[href="https://github.com/Unknownst-Yang/CreativeSystem"]'),
  ).toBeVisible();
});
