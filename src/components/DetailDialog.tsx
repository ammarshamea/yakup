"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { copy, whatsappAbout } from "@/content/ar";
import { media, Photo } from "@/components/Photo";

export type DetailItem = {
  id: string;
  title: string;
  body: string;
  image?: keyof typeof media;
  alt?: string;
  points?: readonly string[];
};

type Props = {
  item: DetailItem | null;
  onClose: () => void;
};

const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function DetailDialog({ item, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const nodes = [...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (node) => !node.hasAttribute("disabled") && node.tabIndex !== -1,
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      previouslyFocused?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  const info = item.image ? media[item.image] : null;

  return createPortal(
    <div className="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={onClose}>
      <div
        ref={panelRef}
        className={`detail-panel${info ? "" : " detail-panel-text"}`}
        onClick={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} className="detail-close" type="button" onClick={onClose}>
          {copy.closeDetails}
        </button>
        {info && item.image ? (
          <Photo
            stem={item.image}
            alt={item.alt ?? item.title}
            widths={[...info.widths]}
            width={info.width}
            height={info.height}
            sizes="(min-width: 760px) 460px, 92vw"
            priority
          />
        ) : null}
        <div className="detail-copy">
          <h2 id="detail-title">{item.title}</h2>
          <p>{item.body}</p>
          {item.points?.length ? (
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : null}
          <a className="btn btn-primary" href={whatsappAbout(item.title)} target="_blank" rel="noopener noreferrer">
            {copy.ctaWhatsapp}
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
