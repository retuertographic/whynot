import { asset } from "./data";

/**
 * Responsive <picture> for files named `<name>-<width>.avif|webp` in public/sites/whynot.
 */
export function Picture({
  name,
  widths,
  sizes,
  alt,
  width,
  height,
  className,
  priority = false,
}: {
  name: string;
  widths: number[];
  sizes: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  const set = (ext: string) => widths.map((w) => `${asset(`${name}-${w}.${ext}`)} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={asset(`${name}-${widths[widths.length - 1]}.webp`)}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
