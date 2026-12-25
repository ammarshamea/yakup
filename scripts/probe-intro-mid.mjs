import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 412, height: 823 } });
await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(1200);
await page.screenshot({ path: "probe-intro-1200.png" });
await page.evaluate(() => sessionStorage.clear());
await page.setViewportSize({ width: 1280, height: 800 });
await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
await page.evaluate(() => {
  sessionStorage.setItem("yakup-intro-seen", "1");
  document.documentElement.classList.add("skip-intro");
});
await page.reload({ waitUntil: "networkidle" });
await page.screenshot({ path: "probe-desktop-hero.png" });
await browser.close();
