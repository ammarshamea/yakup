import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const outDir = "e:/project/yakup/_verify";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });

async function shot(page, name) {
  await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: false });
}

async function audit(viewport, prefix) {
  const page = await browser.newPage({ viewport });
  const broken = [];
  page.on("response", (res) => {
    if (res.status() >= 400 && /\.(png|jpe?g|webp|avif|svg|ico|css|js|woff2)$/i.test(res.url())) {
      broken.push(`${res.status()} ${res.url()}`);
    }
  });

  await page.goto("http://127.0.0.1:4173/", { waitUntil: "load" });
  await page.waitForTimeout(1900);
  const introVisible = await page.locator(".intro").isVisible().catch(() => false);
  await shot(page, `${prefix}-intro`);

  if (introVisible) {
    const skip = page.getByRole("button", { name: "تخطي المقدمة" });
    if (await skip.isVisible().catch(() => false)) {
      await skip.click({ timeout: 1500 }).catch(() => {});
    }
    await page.waitForTimeout(900);
  }

  await page.waitForTimeout(1200);
  const introAfter = await page.evaluate(() => ({
    intro: Boolean(document.querySelector(".intro")),
    playing: document.documentElement.classList.contains("intro-playing"),
    complete: document.documentElement.classList.contains("intro-complete"),
    overflow: getComputedStyle(document.body).overflow,
  }));

  const meta = await page.evaluate(() => {
    const logo = document.querySelector(".hero-logo")?.getBoundingClientRect();
    const title = document.querySelector(".hero h1")?.getBoundingClientRect();
    return {
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      h1: document.querySelectorAll("h1").length,
      intro: Boolean(document.querySelector(".intro")),
      wa: [...document.querySelectorAll('a[href*="wa.me/963969824071"]')].length,
      tel: [...document.querySelectorAll('a[href^="tel:"]')].map((a) => a.getAttribute("href")),
      ctaTop: document.querySelector(".hero-actions .btn-primary")?.getBoundingClientRect().bottom ?? 9999,
      vh: window.innerHeight,
      form: Boolean(document.querySelector(".contact-form")),
      heroLogoOpposite: Boolean(
        logo &&
          title &&
          (window.innerWidth >= 760 ? logo.right <= title.left + 12 : logo.left < window.innerWidth / 2),
      ),
      heroLogoOpacity: document.querySelector(".hero-logo")
        ? getComputedStyle(document.querySelector(".hero-logo")).opacity
        : null,
    };
  });
  meta.introAfter = introAfter;

  await page.waitForFunction(() => {
    const title = document.querySelector(".hero h1");
    return title && Number(getComputedStyle(title).opacity) > 0.95;
  });
  await shot(page, `${prefix}-hero`);
  await page.locator("#solutions").scrollIntoViewIfNeeded();
  await page.waitForFunction(() => {
    const title = document.querySelector("#solutions h2");
    return title && Number(getComputedStyle(title).opacity) > 0.95;
  });
  await shot(page, `${prefix}-solutions`);
  await page.locator("#pergolas").scrollIntoViewIfNeeded();
  await page.getByText("أجواء النهار").click();
  await page.waitForTimeout(800);
  await shot(page, `${prefix}-pergola-day`);
  await page.getByText("إضاءة المساء").click();
  await page.locator("#work").scrollIntoViewIfNeeded();
  await page.waitForFunction(() =>
    [...document.querySelectorAll(".gallery-grid img")].every((img) => img.naturalWidth > 1),
  );
  await shot(page, `${prefix}-gallery`);
  await page.getByRole("button", { name: "عرض برغولا ليلية بإضاءة خطية" }).click();
  await page.waitForFunction(() => {
    const img = document.querySelector(".lightbox img");
    return Boolean(img && img.naturalWidth > 1);
  });
  await page.waitForTimeout(350);
  const lightbox = await page.locator(".lightbox").isVisible();
  await shot(page, `${prefix}-lightbox`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(150);
  const lightboxClosed = !(await page.locator(".lightbox").isVisible().catch(() => false));
  await page.locator("#faq").scrollIntoViewIfNeeded();
  await page.waitForFunction(() => {
    const title = document.querySelector("#faq h2");
    return title && Number(getComputedStyle(title).opacity) > 0.95;
  });
  await shot(page, `${prefix}-faq`);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.waitForFunction(() => {
    const title = document.querySelector("#contact h2");
    return title && Number(getComputedStyle(title).opacity) > 0.95;
  });
  await shot(page, `${prefix}-contact`);
  await page.locator(".contact-form button[type='submit']").click();
  const formError = await page.locator(".contact-form-error").textContent();
  meta.formError = formError;

  if (prefix === "mobile") {
    await page.locator("summary.menu-btn").click();
    await page.waitForTimeout(150);
    const menuOpen = await page.locator("#mobile-nav").isVisible();
    await shot(page, `${prefix}-menu`);
    meta.menuOpen = menuOpen;
    await page.locator("#mobile-nav a[href='#solutions']").click();
    await page.waitForTimeout(200);
    meta.menuClosedAfterNav = !(await page.locator("#mobile-nav").isVisible());
  }

  await page.evaluate(() => {
    document.body.setAttribute("tabindex", "-1");
    document.body.focus();
  });
  await page.keyboard.press("Tab");
  const focusTag = await page.evaluate(() => document.activeElement?.tagName + ":" + (document.activeElement?.textContent || "").slice(0, 40));
  meta.skipFocused = focusTag.includes("تخطي إلى المحتوى");

  const images = await page.evaluate(() =>
    [...document.images].map((img) => ({
      src: img.currentSrc || img.src,
      ok: img.naturalWidth > 0,
      alt: img.alt,
    })),
  );

  console.log(
    JSON.stringify(
      {
        prefix,
        introVisible,
        meta,
        lightbox,
        lightboxClosed,
        focusTag,
        broken,
        brokenImages: images.filter((img) => !img.ok || img.src.startsWith("data:")),
        imageCount: images.length,
      },
      null,
      2,
    ),
  );
  await page.close();
}

await audit({ width: 1280, height: 800 }, "desktop");
await audit({ width: 390, height: 844 }, "mobile");
await browser.close();
