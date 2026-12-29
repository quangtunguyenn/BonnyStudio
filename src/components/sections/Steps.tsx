"use client";

import { useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { scrollToY } from "@/components/providers/SmoothScroll";
import { services } from "@/data/content";
import { CLOUD } from "@/lib/cloud";
import { gsap, NARROW, WIDE } from "@/lib/gsap";
import { useScene } from "@/lib/scene";
import { pinOnce } from "@/lib/one-way";
import { chooseService } from "@/lib/pick";

const LAST = services.length - 1;

/**
 * Bốn buổi chụp trên thước đo chiều cao: cuộn tới đâu, đám mây leo lên tới đó, con lớn thêm một nấc.
 * Màn rộng: giữ khung, ảnh mới kéo lên phủ ảnh cũ. Điện thoại: bốn khối xếp dọc, thước chạy bên trái.
 */
export function Steps() {
  const track = useRef<HTMLDivElement>(null);
  const go = useRef<(i: number) => void>(() => {});
  const [active, setActive] = useState(0);

  useScene(
    () => {
      const q = gsap.utils.selector(track);
      const mm = gsap.matchMedia();
      mm.add(WIDE, () => {
        const root = track.current!;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.5 },
          onUpdate: () => setActive(Math.min(LAST, Math.round(tl.progress() * LAST))),
        });
        tl.fromTo(q("[data-climb]"), { bottom: "0%" }, { bottom: "100%", duration: LAST }, 0);
        tl.fromTo(q("[data-grown]"), { scaleY: 0 }, { scaleY: 1, duration: LAST }, 0);
        q("[data-shot]").forEach((el, i) => {
          if (!i) return;
          tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power2.inOut" }, i - 0.85);
          tl.fromTo(el.querySelectorAll("[data-inner]"), { yPercent: 18 }, { yPercent: 0, duration: 0.7, ease: "power2.inOut" }, i - 0.85);
        });
        const pin = pinOnce({ track: root, timeline: tl, trigger: tl.scrollTrigger! });
        go.current = (i) => {
          if (pin.isFolded()) gsap.to(tl, { progress: i / LAST, duration: 0.9, ease: "power2.inOut", overwrite: true });
          else scrollToY(root.getBoundingClientRect().top + window.scrollY + ((root.offsetHeight - window.innerHeight) * i) / LAST);
        };
        return () => {
          pin.release();
          setActive(0);
        };
      });
      mm.add(NARROW, () => {
        gsap.fromTo(q("[data-grown]"), { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "50% 0%", scrollTrigger: { trigger: track.current, start: "top 60%", end: "bottom 60%", scrub: true } });
        q("[data-shot] > div").forEach((el) => gsap.from(el, { clipPath: "inset(18% 12% 18% 12% round 3rem)", ease: "none", scrollTrigger: { trigger: el, start: "top 98%", end: "top 55%", scrub: true } }));
      });
      return () => mm.revert();
    },
    track,
  );

  return (
    <section id="buoi-chup" className="relative z-2 bg-cream">
      <div ref={track} className="steps-track relative">
        <div className="gutter relative pt-10 pb-(--room) wide:sticky wide:top-0 wide:h-svh wide:overflow-clip wide:py-0">
          {/* Thước đo */}
          <div className="absolute top-10 bottom-(--room) left-3 w-7 text-forest/45 wide:top-[calc(var(--head)+2.5rem)] wide:bottom-[11svh] wide:left-[clamp(1.25rem,5vw,5.5rem)] wide:w-52">
            <div className="ruler absolute inset-y-0 left-0 w-7" aria-hidden="true" />
            <div data-grown className="absolute inset-y-0 left-0 w-[3px] origin-bottom rounded-full bg-forest" aria-hidden="true" />
            <div data-climb className="absolute bottom-0 left-0 hidden w-16 -translate-x-1/2 translate-y-1/2 wide:block" aria-hidden="true">
              <svg viewBox="-2 -2 104 68" className="w-full fill-cream stroke-forest" strokeWidth="4">
                <path d={CLOUD} />
                <path d="M37 38q3 5 7 0M58 38q3 5 7 0M45 47q6 6 12 0" strokeLinecap="round" strokeWidth="3.500" />
              </svg>
            </div>
            <ol className="absolute inset-0 hidden wide:block">
              {services.map((s, i) => (
                <li key={s.id} className="absolute left-14 translate-y-1/2" style={{ bottom: `${(i / LAST) * 100}%` }}>
                  <button type="button" onClick={() => go.current(i)} aria-current={active === i ? "step" : undefined} className={`serif origin-left py-2 text-left text-[clamp(1.2rem,1.95vw,1.9rem)] whitespace-nowrap transition-[color,scale] duration-500 ease-soft ${active === i ? "scale-120 text-forest" : "text-soft hover:text-forest"}`}>
                    {s.short}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <ol className="grid gap-16 pl-7 wide:h-full wide:gap-0 wide:pl-0">
            {services.map((s, i) => (
              <li key={s.id} className="grid gap-6 wide:pointer-events-none wide:absolute wide:inset-0 wide:block" style={{ zIndex: i }}>
                <div data-shot className="grid grid-cols-[1.6fr_1fr] items-end gap-3 wide:absolute wide:inset-y-0 wide:right-0 wide:w-[50vw] wide:grid-cols-[1.7fr_1fr] wide:gap-4 wide:bg-cream wide:pt-[calc(var(--head)+0.5rem)] wide:pb-[6svh] wide:pr-[clamp(4.5rem,6vw,6rem)]">
                  <div className="relative aspect-[4/5] overflow-hidden wide:aspect-auto wide:h-full">
                    <div data-inner className="absolute inset-0">
                      <Photo name={s.photos[0].name} alt={s.photos[0].alt} focus={s.photos[0].focus} sizes="(min-width: 1024px) 32vw, 60vw" />
                    </div>
                  </div>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-full wide:mb-[6svh]">
                    <div data-inner className="absolute inset-0">
                      <Photo name={s.photos[1].name} alt={s.photos[1].alt} focus={s.photos[1].focus} sizes="(min-width: 1024px) 18vw, 36vw" />
                    </div>
                  </div>
                </div>
                <div className={`grid justify-items-start gap-4 transition-[opacity,translate,visibility] duration-700 ease-soft wide:pointer-events-auto wide:absolute wide:top-1/2 wide:left-[23vw] wide:w-[24.5vw] wide:-translate-y-1/2 wide:gap-6 ${active === i ? "" : i < active ? "wide:invisible wide:-translate-y-[calc(50%+3rem)] wide:opacity-0" : "wide:invisible wide:-translate-y-[calc(50%-3rem)] wide:opacity-0"}`}>
                  <h2 className="serif text-title wide:text-[clamp(2.3rem,3.5vw,4rem)]">{s.title}</h2>
                  <p className="text-lead text-soft">{s.text}</p>
                  <a href="#dat-lich" onClick={() => chooseService(s.id)} className="btn btn-forest">
                    Đặt buổi {s.short.toLowerCase()}
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
