"use client";

import { useCallback, useState } from "react";
import { copy } from "@/content/ar";
import { media, Photo } from "@/components/Photo";
import { DetailDialog, type DetailItem } from "@/components/DetailDialog";

function useDetail() {
  const [item, setItem] = useState<DetailItem | null>(null);
  const close = useCallback(() => setItem(null), []);
  return { item, setItem, close };
}

export function SolutionCards() {
  const { item, setItem, close } = useDetail();

  return (
    <>
      <div className="cards">
        {copy.solutions.map((entry) => {
          const info = media[entry.image];
          return (
            <button
              className="card"
              type="button"
              key={entry.id}
              onClick={() =>
                setItem({
                  id: entry.id,
                  title: entry.title,
                  body: entry.details,
                  image: entry.image,
                  alt: entry.alt,
                  points: entry.points,
                })
              }
            >
              <Photo
                stem={entry.image}
                alt={entry.alt}
                widths={[...info.widths]}
                width={info.width}
                height={info.height}
                sizes="(min-width: 1040px) 270px, (min-width: 760px) 45vw, 360px"
              />
              <div className="card-body">
                <h3>{entry.title}</h3>
                <p>{entry.body}</p>
              </div>
            </button>
          );
        })}
      </div>
      <DetailDialog item={item} onClose={close} />
    </>
  );
}

export function SpaceCards() {
  const { item, setItem, close } = useDetail();

  return (
    <>
      <div className="space-grid">
        {copy.spaces.map((entry) => {
          const info = media[entry.image];
          return (
            <button
              className="space-card"
              type="button"
              key={entry.title}
              onClick={() =>
                setItem({
                  id: entry.title,
                  title: entry.title,
                  body: entry.details,
                  image: entry.image,
                  alt: entry.alt,
                })
              }
            >
              <Photo
                stem={entry.image}
                alt={entry.alt}
                widths={[...info.widths]}
                width={info.width}
                height={info.height}
                sizes="(min-width: 1040px) 360px, (min-width: 760px) 45vw, 92vw"
              />
              <div className="card-body">
                <h3>{entry.title}</h3>
                <p>{entry.body}</p>
              </div>
            </button>
          );
        })}
      </div>
      <DetailDialog item={item} onClose={close} />
    </>
  );
}

export function WhyCards() {
  return (
    <div className="why-grid">
      {copy.why.map((item) => {
        const info = media[item.image];
        return (
          <article className="why-card" key={item.title}>
            <Photo
              stem={item.image}
              alt={item.alt}
              widths={[...info.widths]}
              width={info.width}
              height={info.height}
              sizes="(min-width: 1040px) 360px, (min-width: 760px) 45vw, 92vw"
            />
            <div className="card-body">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ServicePoints({
  items,
  light = false,
}: {
  items: typeof copy.pergolaPoints | typeof copy.awningItems;
  light?: boolean;
}) {
  const { item, setItem, close } = useDetail();

  return (
    <>
      <div className="points">
        {items.map((entry) => (
          <button
            className={`point${light ? " point-light" : ""}`}
            type="button"
            key={entry.title}
            onClick={() =>
              setItem({
                id: entry.title,
                title: entry.title,
                body: entry.details,
                image: entry.image,
                alt: entry.alt,
              })
            }
          >
            <strong>{entry.title}</strong>
            <span>{entry.body}</span>
          </button>
        ))}
      </div>
      <DetailDialog item={item} onClose={close} />
    </>
  );
}
