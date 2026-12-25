"use client";

import gsap from "gsap";
import { useLayoutEffect, useMemo, useRef } from "react";
import { copy, site, telHref, whatsappHref } from "@/content/ar";

type Props = {
  svg: string;
};

function toHeroSvg(svg: string) {
  return svg
    .replaceAll("intro-shadow", "hero-shadow")
    .replaceAll("intro-slats", "hero-slats")
    .replaceAll("slat-1", "hero-slat-1")
    .replaceAll("slat-2", "hero-slat-2")
    .replaceAll("slat-3", "hero-slat-3")
    .replaceAll("intro-wordmark", "hero-wordmark")
    .replaceAll("intro-arc", "hero-arc")
    .replaceAll("intro-arabic", "hero-arabic")
    .replace('role="img"', 'aria-hidden="true"')
    .replace(' aria-label="يعقوب للمظلات"', "");
}

export function HeroStage({ svg }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const motion = useRef<gsap.core.Timeline | null>(null);
  const heroSvg = useMemo(() => toHeroSvg(svg), [svg]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const shadow = root.querySelector("#hero-shadow");
    const slat1 = root.querySelector("#hero-slat-1");
    const slat2 = root.querySelector("#hero-slat-2");
    const slat3 = root.querySelector("#hero-slat-3");
    const wordmark = root.querySelector("#hero-wordmark");
    const arc = root.querySelector("#hero-arc");
    const arabic = root.querySelector("#hero-arabic");
    const parts = [shadow, slat1, slat2, slat3, wordmark, arc, arabic];

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(parts, { x: 0, y: 0, opacity: 1, clipPath: "none" });
      return;
    }

    gsap.set(shadow, { x: 26, y: -22, opacity: 0.34 });
    gsap.set(slat1, { x: -30, y: 24, opacity: 0.34 });
    gsap.set(slat2, { x: 10, y: 32, opacity: 0.34 });
    gsap.set(slat3, { x: 32, y: -20, opacity: 0.34 });
    gsap.set(wordmark, { opacity: 0.22, clipPath: "inset(0 0 0 100%)" });
    gsap.set(arc, { opacity: 0.22, clipPath: "inset(0 0 0 100%)" });
    gsap.set(arabic, { opacity: 0.22, clipPath: "inset(0 100% 0 0)" });

    const play = () => {
      motion.current?.kill();
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });
      motion.current = tl;
      tl.to(shadow, { x: 0, y: 0, opacity: 1, duration: 0.78 }, 0)
        .to(slat1, { x: 0, y: 0, opacity: 1, duration: 0.72 }, 0.18)
        .to(slat2, { x: 0, y: 0, opacity: 1, duration: 0.72 }, 0.34)
        .to(slat3, { x: 0, y: 0, opacity: 1, duration: 0.72 }, 0.5)
        .to(arc, { opacity: 1, clipPath: "inset(0 0 0 0%)", duration: 0.82 }, 0.86)
        .to(wordmark, { opacity: 1, clipPath: "inset(0 0 0 0%)", duration: 0.88 }, 1.1)
        .to(arabic, { opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 0.78 }, 1.38);
    };

    const pauseIfHidden = () => {
      const tl = motion.current;
      if (!tl) return;
      if (document.hidden) tl.pause();
      else tl.resume();
    };
    document.addEventListener("visibilitychange", pauseIfHidden);

    if (document.documentElement.classList.contains("intro-complete")) {
      play();
      return () => {
        document.removeEventListener("visibilitychange", pauseIfHidden);
        motion.current?.kill();
      };
    }

    const observer = new MutationObserver(() => {
      if (!document.documentElement.classList.contains("intro-complete")) return;
      observer.disconnect();
      play();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseIfHidden);
      motion.current?.kill();
    };
  }, [heroSvg]);

  return (
    <div className="wrap hero-stage" ref={rootRef}>
      <div className="hero-copy">
        <p className="kicker">{copy.heroKicker}</p>
        <h1>{copy.heroTitle}</h1>
        <p>{copy.heroLead}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
            {copy.ctaWhatsapp}
          </a>
          <a className="btn btn-secondary" href={telHref(site.phones.secondary)}>
            {copy.ctaCall}
          </a>
        </div>
      </div>
      <div className="hero-brand">
        <div
          className="hero-logo hero-logo-svg"
          role="img"
          aria-label="يعقوب للمظلات"
          dangerouslySetInnerHTML={{ __html: heroSvg }}
        />
      </div>
    </div>
  );
}
