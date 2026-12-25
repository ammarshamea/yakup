import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.addInitScript(() => sessionStorage.setItem("yakup-intro-seen", "1"));
await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
const info = await page.evaluate(() => {
  const logo = document.querySelector(".hero-logo");
  const h1 = document.querySelector("h1");
  const copy = document.querySelector(".hero-copy");
  return {
    logo: logo?.getBoundingClientRect(),
    h1Align: h1 ? getComputedStyle(h1).textAlign : null,
    copyAlign: copy ? getComputedStyle(copy).textAlign : null,
    copyBox: copy?.getBoundingClientRect(),
    dir: getComputedStyle(document.documentElement).direction,
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
