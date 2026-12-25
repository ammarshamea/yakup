import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const outDir = "e:/project/yakup/_verify";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });

async function run(viewport, prefix) {
  const page = await browser.newPage({ viewport });
  await page.goto("http://127.0.0.1:4173/?v=logo-left", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${outDir}/${prefix}-intro-450.png` });
  await page.waitForTimeout(950);
  await page.screenshot({ path: `${outDir}/${prefix}-intro-1400.png` });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${outDir}/${prefix}-intro-2400.png` });
  const skip = page.getByRole("button", { name: "تخطي المقدمة" });
  if (await skip.isVisible().catch(() => false)) {
    await skip.click({ timeout: 2000 }).catch(() => {});
  }
  await page.waitForTimeout(900);
  const logo = await page.locator(".brand-link").boundingBox();
  const menu = prefix === "mobile" ? await page.locator(".menu-btn").boundingBox() : null;
  await page.screenshot({ path: `${outDir}/${prefix}-logo-left.png` });
  console.log(JSON.stringify({ prefix, logo, menu, vw: viewport.width }));
  await page.close();
}

await run({ width: 1280, height: 800 }, "desktop");
await run({ width: 390, height: 844 }, "mobile");
await browser.close();
