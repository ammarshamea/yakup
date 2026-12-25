import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });

async function run(viewport, prefix) {
  const page = await browser.newPage({ viewport });
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1200);
  const intro = await page.locator(".intro").isVisible().catch(() => false);
  await page.screenshot({ path: `e:/project/yakup/_verify/${prefix}-intro-1200.png` });
  if (intro) {
    await page.getByRole("button", { name: "تخطي المقدمة" }).click({ timeout: 1500 }).catch(() => {});
    await page.waitForTimeout(500);
  }
  await page.locator("#work").scrollIntoViewIfNeeded();
  await page.waitForFunction(() =>
    [...document.querySelectorAll(".gallery-grid img")].every((img) => img.naturalWidth > 1),
  );
  await page.getByRole("button", { name: "عرض برغولا ليلية بإضاءة خطية" }).click();
  await page.waitForFunction(() => {
    const img = document.querySelector(".lightbox img");
    return Boolean(img && img.naturalWidth > 1);
  });
  await page.waitForTimeout(400);
  const box = await page.locator(".lightbox img").boundingBox();
  await page.screenshot({ path: `e:/project/yakup/_verify/${prefix}-lightbox-wait.png` });
  console.log(JSON.stringify({ prefix, intro, box }));
  await page.close();
}

await run({ width: 1280, height: 800 }, "desktop");
await run({ width: 390, height: 844 }, "mobile");
await browser.close();
