/** Hình vẽ tay một nét, theo kiểu hình trên poster của Bonny. Tự vẽ ra khi cuộn tới rồi đung đưa nhẹ (data-doodle trong Motion.tsx). */
const shapes = {
  bunny: ["M38 44C30 20 34 8 41 10C48 12 47 30 48 40M56 40C56 26 62 10 69 13C76 17 68 36 63 45", "M48 40C52 38 54 38 56 40M38 44C26 52 26 76 50 78C76 78 76 52 63 45", "M42 58v3M59 58v3M48 66q3 3 6 0"],
  bow: ["M50 40C34 18 14 24 18 40C21 54 40 50 50 40C60 50 79 54 82 40C86 24 66 18 50 40Z", "M48 44C42 58 36 68 26 80M52 44C58 58 64 68 74 80"],
  star: ["M50 16L59 39L84 41L65 57L71 82L50 68L29 82L35 57L16 41L41 39Z"],
  cookie: ["M50 18A32 32 0 1 0 82 50C74 52 70 46 72 40C64 42 58 36 60 28C54 28 50 24 50 18Z", "M38 40l.1.1M46 58l.1.1M33 57l.1.1M60 63l.1.1M52 44l.1.1M46 72l.1.1"],
  bear: ["M28 36a11 11 0 1 1 14-12M72 36a11 11 0 1 0-14-12", "M50 22C28 22 20 40 22 56C24 74 38 82 50 82C62 82 76 74 78 56C80 40 72 22 50 22Z", "M39 48v4M61 48v4M50 58c-6 0-6 8 0 8s6-8 0-8M50 66v5"],
  heart: ["M50 80C20 60 14 42 22 30C30 18 46 22 50 36C54 22 70 18 78 30C86 42 80 60 50 80Z"],
  butterfly: ["M50 34v34M50 40C36 14 14 22 22 42C26 52 40 52 50 46C60 52 74 52 78 42C86 22 64 14 50 40", "M50 52C38 54 28 64 34 74C42 82 50 68 50 58C50 68 58 82 66 74C72 64 62 54 50 52"],
};
export type DoodleName = keyof typeof shapes;

export function Doodle({ name, className = "" }: { name: DoodleName; className?: string }) {
  return (
    <svg data-doodle viewBox="6 4 88 84" aria-hidden="true" className={`pointer-events-none fill-none stroke-current ${className}`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {shapes[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
