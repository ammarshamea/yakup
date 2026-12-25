import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 412, height: 823 } });
await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(200);
const info = await page.evaluate(() => {
  const host = document.querySelector(".intro-logo");
  const svg = host?.querySelector("svg");
  const headerCta = document.querySelector(".header-cta");
  return {
    hostHtml: host?.innerHTML.slice(0, 120) || null,
    hostBox: host?.getBoundingClientRect(),
    svgBox: svg?.getBoundingClientRect(),
    svgCount: host?.querySelectorAll("svg").length || 0,
    svgDisplay: svg ? getComputedStyle(svg).display : null,
    svgWidth: svg ? getComputedStyle(svg).width : null,
    svgHeight: svg ? getComputedStyle(svg).height : null,
    svgOpacity: svg ? getComputedStyle(svg).opacity : null,
    headerCtaDisplay: headerCta ? getComputedStyle(headerCta).display : null,
    slat: document.querySelector("#slat-1")
      ? getComputedStyle(document.querySelector("#slat-1")).transform
      : null,
  };
});
console.log(JSON.stringify(info, null, 2));
await page.screenshot({ path: "probe-intro-200.png" });
await browser.close();
