import { site } from "@/data/site";

/** Điểm trên Google Maps, bấm vào để kiểm chứng. */
export function Rating({ className = "" }: { className?: string }) {
  return (
    <a href={site.google.link} target="_blank" rel="noreferrer" className={`group inline-flex min-h-11 items-center gap-3 ${className}`}>
      <span className="serif text-[1.9rem] leading-none">{site.google.score}</span>
      <span className="grid gap-0.5">
        <svg viewBox="0 0 120 24" className="h-4 w-20 fill-[#e9b44c]" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} transform={`translate(${i * 24} 0)`} d="M12 2.500l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.700l-6.100 3.400 1.400-6.800L2.200 9.600l6.900-.8z" />
          ))}
        </svg>
        <span className="text-sm leading-tight decoration-1 underline-offset-4 group-hover:underline">Đánh giá trên Google Maps</span>
      </span>
    </a>
  );
}
