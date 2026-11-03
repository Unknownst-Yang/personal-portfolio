/**
 * 截图 + 控制台体检工具
 *
 *   node shot.cjs <url> <输出目录>
 *   node shot.cjs http://localhost:5174/ D:/项目/frontend-lab/.shots
 */
const { chromium } = require("@playwright/test");

const url = process.argv[2] || "http://localhost:5174/";
const out = process.argv[3] || ".";

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(`PAGEERROR: ${String(e)}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`CONSOLE: ${m.text()}`);
  });
  page.on("requestfailed", (r) => {
    errors.push(`REQFAIL: ${r.url()} :: ${r.failure()?.errorText}`);
  });

  await page.goto(url, { waitUntil: "networkidle" });
  await page.mouse.move(760, 320);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}\\01-hero.png` });

  await page.evaluate(() => window.scrollTo(0, 1000));
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}\\02-about-skills.png` });

  await page.evaluate(() => window.scrollTo(0, 2250));
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}\\03-projects.png` });

  const heading = await page.locator("h1").first().textContent();
  console.log(
    `URL=${url}\nH1=${(heading || "").trim()}\nnav项=${await page.locator("header nav ul li").count()}\n` +
      `h2数=${await page.locator("h2").count()}\n错误: ${errors.length ? errors.join(" || ") : "无"}`,
  );
  await browser.close();
})().catch((e) => {
  console.error("FAIL", e.message);
  process.exit(1);
});
