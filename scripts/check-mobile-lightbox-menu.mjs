import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://127.0.0.1:4173/", { waitUntil: "load" });
await page.waitForTimeout(1200);
const skip = page.getByRole("button", { name: "تخطي المقدمة" });
if (await skip.isVisible().catch(() => false)) {
  await skip.click({ timeout: 1500 }).catch(() => {});
  await page.waitForTimeout(500);
}

await page.locator("summary.menu-btn").click();
await page.locator("#mobile-nav a[href='#work']").click();
await page.waitForTimeout(250);
const menuClosed = !(await page.locator("#mobile-nav").isVisible());

await page.locator("#work").scrollIntoViewIfNeeded();
await page.getByRole("button", { name: "عرض برغولا ليلية بإضاءة خطية" }).click();
await page.waitForSelector(".lightbox");
const sticky = await page.evaluate(() => {
  const el = document.querySelector(".sticky-cta");
  const style = el ? getComputedStyle(el) : null;
  return {
    visibility: style?.visibility,
    display: style?.display,
    hasLightbox: Boolean(document.querySelector(".lightbox")),
  };
});
await page.screenshot({ path: "e:/project/yakup/_verify/mobile-lightbox-sticky.png" });

await page.evaluate(() => {
  document.body.setAttribute("tabindex", "-1");
  document.body.focus();
});
await page.keyboard.press("Escape");
await page.waitForTimeout(150);
const lightboxClosed = !(await page.locator(".lightbox").isVisible().catch(() => false));

await page.goto("http://127.0.0.1:4173/", { waitUntil: "load" });
await page.evaluate(() => {
  document.body.setAttribute("tabindex", "-1");
  document.body.focus();
});
await page.keyboard.press("Tab");
const firstFocus = await page.evaluate(() => document.activeElement?.textContent?.trim());
await page.keyboard.press("Enter");
const afterSkip = await page.evaluate(() => location.hash);

console.log(JSON.stringify({ menuClosed, sticky, lightboxClosed, firstFocus, afterSkip }, null, 2));
await browser.close();
