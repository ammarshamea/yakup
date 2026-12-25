"use client";

import { useEffect, useState } from "react";
import { copy, whatsappHref } from "@/content/ar";

export function StickyCta() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHidden(Boolean(entry?.isIntersecting)),
      { threshold: 0.22 },
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`sticky-cta${hidden ? " is-hidden" : ""}`}>
      <a className="btn btn-primary" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
        {copy.ctaWhatsapp}
      </a>
    </div>
  );
}
