import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 412, height: 823 } });
await page.addInitScript(() => {
  window.__lcp = [];
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      window.__lcp.push({
        time: Math.round(entry.startTime),
        size: entry.size,
        tag: entry.element?.tagName,
        src: entry.element?.getAttribute?.("src") || "",
        alt: entry.element?.getAttribute?.("alt") || "",
      });
    }
  }).observe({ type: "largest-contentful-paint", buffered: true });
});

await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(120);
const early = await page.evaluate(() => ({
  reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  skip: document.documentElement.classList.contains("skip-intro"),
  intro: Boolean(document.querySelector(".intro")),
  introOpacity: document.querySelector(".intro")
    ? getComputedStyle(document.querySelector(".intro")).opacity
    : null,
  lcp: window.__lcp,
}));
await page.screenshot({ path: "probe-early.png" });
await page.waitForTimeout(2000);
const late = await page.evaluate(() => ({
  intro: Boolean(document.querySelector(".intro")),
  lcp: window.__lcp,
  seen: sessionStorage.getItem("yakup-intro-seen"),
}));
await page.screenshot({ path: "probe-late.png" });
console.log(JSON.stringify({ early, late }, null, 2));
await browser.close();
