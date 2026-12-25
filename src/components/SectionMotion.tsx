"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect } from "react";

const SECTION_ITEMS = "h2, .lead, .about-lead-title";

function whenIntroDone(play: () => void) {
  if (document.documentElement.classList.contains("intro-complete")) {
    play();
    return () => undefined;
  }

  const observer = new MutationObserver(() => {
    if (!document.documentElement.classList.contains("intro-complete")) return;
    observer.disconnect();
    play();
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function SectionMotion() {
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const heroBits = gsap.utils.toArray<HTMLElement>(".hero-copy > *");
      const header = document.querySelector<HTMLElement>(".site-header");
      if (heroBits.length) gsap.set(heroBits, { opacity: 0, y: 22 });
      if (header) gsap.set(header, { opacity: 0, y: -14 });

      const sections = gsap.utils.toArray<HTMLElement>("main > .section");
      sections.forEach((section) => {
        const items = section.querySelectorAll<HTMLElement>(SECTION_ITEMS);
        if (!items.length) return;
        gsap.set(items, { opacity: 0, y: 18 });
        ScrollTrigger.create({
          trigger: section,
          start: "top 82%",
          once: true,
          onEnter: () => {
            gsap.to(items, {
              opacity: 1,
              y: 0,
              duration: 0.62,
              stagger: 0.06,
              ease: "power3.out",
              overwrite: "auto",
            });
          },
        });
      });
    });

    const stopWait = whenIntroDone(() => {
      const heroBits = gsap.utils.toArray<HTMLElement>(".hero-copy > *");
      const header = document.querySelector<HTMLElement>(".site-header");
      gsap.to(heroBits, {
        opacity: 1,
        y: 0,
        duration: 0.82,
        stagger: 0.1,
        ease: "power3.out",
      });
      if (header) {
        gsap.to(header, { opacity: 1, y: 0, duration: 0.62, ease: "power3.out" });
      }
      ScrollTrigger.refresh();
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      stopWait();
      window.removeEventListener("load", refresh);
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
