import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.addInitScript(() => {
  sessionStorage.setItem("yakup-intro-seen", "1");
});
await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
const info = await page.evaluate(() => {
  const cta = document.querySelector(".header-cta");
  const menu = document.querySelector(".menu-btn");
  const wa = document.querySelector(".hero-actions .btn-primary");
  const sticky = document.querySelector(".sticky-cta");
  return {
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
    headerCta: cta ? getComputedStyle(cta).display : null,
    menu: menu ? getComputedStyle(menu).display : null,
    waVisible: wa ? wa.getBoundingClientRect().bottom < window.innerHeight : false,
    sticky: sticky ? getComputedStyle(sticky).display : null,
    h1: document.querySelector("h1")?.textContent,
  };
});
console.log(JSON.stringify(info, null, 2));
await page.screenshot({ path: "probe-mobile-hero.png" });
await browser.close();
