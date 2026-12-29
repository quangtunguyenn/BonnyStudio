import sizesOf from "@/data/image-sizes.json";

const WIDTHS = [240, 480, 640, 828, 1080, 1440, 1920]; // khớp WIDTHS trong scripts/build-images.mjs

/** "hero/sheep" + cỡ 828 → /images/hero/sheep-828.avif. Không xin cỡ lớn hơn cỡ lớn nhất đã dựng. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const original = sizesOf[src as keyof typeof sizesOf]?.[0] ?? 1920;
  const largest = WIDTHS.filter((_, i) => i === 0 || WIDTHS[i - 1] < original).pop()!;
  return `/images/${src}-${Math.min(width, largest)}.avif`;
}
