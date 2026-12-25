"use client";

import { useCallback, useState } from "react";
import { copy } from "@/content/ar";
import { media, Photo } from "@/components/Photo";
import { DetailDialog, type DetailItem } from "@/components/DetailDialog";

export function Gallery() {
  const [item, setItem] = useState<DetailItem | null>(null);
  const close = useCallback(() => setItem(null), []);

  return (
    <>
      <div className="gallery-grid">
        {copy.gallery.map((entry) => {
          const info = media[entry.stem];
          return (
            <button
              key={entry.stem}
              type="button"
              onClick={() =>
                setItem({
                  id: entry.stem,
                  title: entry.title,
                  body: entry.body,
                  image: entry.stem,
                  alt: entry.alt,
                })
              }
              aria-label={entry.alt}
            >
              <Photo
                stem={entry.stem}
                alt={entry.alt}
                widths={[...info.widths]}
                width={info.width}
                height={info.height}
                sizes="(min-width: 760px) 360px, 92vw"
              />
            </button>
          );
        })}
      </div>
      <DetailDialog item={item} onClose={close} />
    </>
  );
}
