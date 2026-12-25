import { chromium } from "playwright";

async function measure({ skipIntro, reducedMotion }) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 412, height: 823 },
    deviceScaleFactor: 1.75,
    reducedMotion: reducedMotion ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  if (skipIntro) {
    await page.addInitScript(() => sessionStorage.setItem("yakup-intro-seen", "1"));
  }
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "load" });
  const result = await page.evaluate(async () => {
    const lcp = await new Promise((resolve) => {
      let last = null;
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        last = entries[entries.length - 1];
      });
      observer.observe({ type: "largest-contentful-paint", buffered: true });
      setTimeout(() => {
        observer.disconnect();
        resolve(
          last
            ? {
                time: last.startTime,
                size: last.size,
                url: last.url,
                tag: last.element?.tagName,
                className: last.element?.className,
                intro: Boolean(document.querySelector(".intro")),
                skip: document.documentElement.classList.contains("skip-intro"),
              }
            : null,
        );
      }, 2500);
    });
    const paints = performance.getEntriesByType("paint").map((entry) => ({
      name: entry.name,
      time: entry.startTime,
    }));
    return { lcp, paints, reduced: matchMedia("(prefers-reduced-motion: reduce)").matches };
  });
  await browser.close();
  return result;
}

const runs = {
  intro: await measure({ skipIntro: false, reducedMotion: false }),
  skip: await measure({ skipIntro: true, reducedMotion: false }),
  reduced: await measure({ skipIntro: false, reducedMotion: true }),
};
console.log(JSON.stringify(runs, null, 2));
