import { assetPath } from "@/lib/asset-path";

type PhotoProps = {
  stem: string;
  alt: string;
  widths: number[];
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function Photo({
  stem,
  alt,
  widths,
  width,
  height,
  sizes,
  priority = false,
  className,
}: PhotoProps) {
  const fallback = widths[widths.length - 1];
  const avif = widths.map((w) => `${assetPath(`/img/${stem}-${w}.avif`)} ${w}w`).join(", ");
  const webp = widths.map((w) => `${assetPath(`/img/${stem}-${w}.webp`)} ${w}w`).join(", ");

  return (
    <picture>
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img
        src={assetPath(`/img/${stem}-${fallback}.webp`)}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className={["photo", `photo-${stem}`, className].filter(Boolean).join(" ")}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "low"}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}

export const media = {
  "hero-night": { widths: [800, 1280, 1920], width: 800, height: 566 },
  "pergola-night": { widths: [640, 1080], width: 1080, height: 1037 },
  "night-wide": { widths: [640, 1080], width: 1080, height: 1401 },
  restaurant: { widths: [640, 1080], width: 1080, height: 1344 },
  "restaurant-day": { widths: [640, 1080], width: 1080, height: 510 },
  "aluminum-roof": { widths: [640, 960], width: 960, height: 540 },
  "install-team": { widths: [540], width: 540, height: 701 },
  "garden-awning": { widths: [540], width: 540, height: 692 },
  carport: { widths: [540], width: 540, height: 274 },
  remote: { widths: [540], width: 540, height: 288 },
  "install-field": { widths: [540], width: 540, height: 575 },
} as const;
