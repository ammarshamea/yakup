"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { copy } from "@/content/ar";

const KEY = "yakup-intro-seen";

type Props = {
  svg: string;
};

function markIntroComplete() {
  document.documentElement.classList.add("intro-complete");
  document.documentElement.classList.remove("intro-playing");
  document.body.style.overflow = "";
}

export function LogoIntro({ svg }: Props) {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const finishing = useRef(false);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(KEY) === "1";
    if (reduced || seen) {
      markIntroComplete();
      setVisible(false);
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    document.documentElement.classList.add("intro-playing");
    document.body.style.overflow = "hidden";
    skipRef.current?.focus();

    const ctx = gsap.context(() => {
      const cassette = root.querySelector(".intro-cassette-bar");
      const fabric = root.querySelector(".intro-fabric");
      const logo = root.querySelector(".intro-logo");
      const skip = root.querySelector(".intro-skip");
      const slats = ["#intro-shadow", "#slat-1", "#slat-2", "#slat-3"]
        .map((selector) => root.querySelector(selector))
        .filter(Boolean);
      const wordmark = root.querySelector("#intro-wordmark");
      const arc = root.querySelector("#intro-arc");
      const arabic = root.querySelector("#intro-arabic");

      gsap.set(cassette, { scaleX: 0, transformOrigin: "center center" });
      gsap.set(fabric, { scaleY: 0, transformOrigin: "top center" });
      gsap.set(slats, { clipPath: "inset(0 0 100% 0)", opacity: 0.35 });
      gsap.set([wordmark, arabic], { opacity: 0, y: 10 });
      gsap.set(arc, { clipPath: "inset(0 50% 0 50%)" });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => beginLeave(),
      });
      timeline.current = tl;

      tl.to(cassette, { scaleX: 1, duration: 0.36 }, 0)
        .to(fabric, { scaleY: 1, duration: 0.78 }, 0.1)
        .to(slats[0], { clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.58 }, 0.62)
        .to(slats[1], { clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.58 }, 0.7)
        .to(slats[2], { clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.58 }, 0.78)
        .to(slats[3], { clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.58 }, 0.86)
        .to(arc, { clipPath: "inset(0 0% 0 0%)", duration: 0.52 }, 0.98)
        .to(wordmark, { opacity: 1, y: 0, duration: 0.46 }, 1.04)
        .to(arabic, { opacity: 1, y: 0, duration: 0.46 }, 1.2)
        .to({}, { duration: 0.7 });

      function beginLeave() {
        if (finishing.current) return;
        finishing.current = true;
        sessionStorage.setItem(KEY, "1");
        markIntroComplete();
        if (root) root.style.pointerEvents = "none";
        tl.kill();

        const leave = gsap.timeline({
          onComplete: () => {
            setVisible(false);
            document.getElementById("main")?.focus();
          },
        });
        timeline.current = leave;
        leave
          .to([logo, skip], { opacity: 0, duration: 0.28, ease: "power1.out" }, 0)
          .to(fabric, { scaleY: 0, duration: 0.62, ease: "power2.inOut" }, 0.08)
          .to(cassette, { scaleX: 0.92, opacity: 0, duration: 0.28, ease: "power1.out" }, 0.46)
          .to(root, { opacity: 0, duration: 0.22, ease: "power1.out" }, 0.52);
      }

      (root as HTMLDivElement & { beginLeave?: () => void }).beginLeave = beginLeave;
    }, root);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        (root as HTMLDivElement & { beginLeave?: () => void }).beginLeave?.();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      timeline.current?.kill();
      ctx.revert();
      document.body.style.overflow = "";
      document.documentElement.classList.remove("intro-playing");
    };
  }, []);

  function finish() {
    const root = rootRef.current as (HTMLDivElement & { beginLeave?: () => void }) | null;
    root?.beginLeave?.();
  }

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="intro"
      role="dialog"
      aria-modal="true"
      aria-label="مقدمة يعقوب للمظلات"
    >
      <div className="intro-pattern" aria-hidden="true" />
      <div className="intro-awning" aria-hidden="true">
        <div className="intro-cassette">
          <span className="intro-cassette-bar" />
        </div>
        <div className="intro-fabric">
          <div className="intro-fabric-cloth" />
          <div className="intro-valance" />
        </div>
      </div>
      <div className="intro-logo" dangerouslySetInnerHTML={{ __html: svg }} />
      <button ref={skipRef} className="intro-skip" type="button" onClick={finish}>
        {copy.introSkip}
      </button>
    </div>
  );
}
