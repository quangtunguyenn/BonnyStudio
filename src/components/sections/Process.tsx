"use client";

import { useRef } from "react";
import { Doodle } from "@/components/ui/Doodle";
import { process } from "@/data/content";
import { CLOUD } from "@/lib/cloud";
import { gsap, NARROW, WIDE } from "@/lib/gsap";
import { useScene } from "@/lib/scene";

/** Năm bước của một buổi chụp. Một sợi len chạy qua các bước, cuộn tới đâu sợi len dài tới đó. */
export function Process() {
  const root = useRef<HTMLElement>(null);
  useScene(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add({ wide: WIDE, narrow: NARROW }, (c) => {
        const wide = c.conditions?.wide;
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: q("ol")[0], start: wide ? "top 82%" : "top 75%", end: wide ? "top 28%" : "bottom 65%", scrub: 0.7 } });
        if (wide) tl.fromTo(q("[data-yarn]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 5 }, 0);
        else tl.fromTo(q("[data-yarn-down]"), { scaleY: 0 }, { scaleY: 1, duration: 5 }, 0);
        q("[data-puff]").forEach((el, i) => tl.from(el, { scale: 0, rotate: -20, duration: 0.8, ease: "back.out(1.8)" }, i * (wide ? 1.02 : 1)));
      });
      return () => mm.revert();
    },
    root,
  );
  return (
    <section ref={root} className="grain relative overflow-clip bg-wool py-(--room)">
      <Doodle name="bunny" className="absolute top-[9%] right-[8%] w-16 text-bear wide:w-28" />
      <div className="gutter">
        <h2 data-split className="serif max-w-[14ch] pr-14 text-title wide:max-w-none wide:pr-40">Một buổi chụp diễn ra thế nào</h2>
        <div className="relative mt-10 wide:mt-20">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-28 w-full overflow-visible fill-none stroke-brick wide:block" aria-hidden="true">
            <path data-yarn vectorEffect="none" strokeWidth="2" d="M0 62C50 20 90 20 130 60C190 118 240 110 300 60C350 16 410 18 470 60C530 104 590 106 650 60C710 14 770 18 830 60C890 104 950 104 1010 60C1070 18 1120 22 1200 58" />
          </svg>
          <span data-yarn-down className="absolute top-4 bottom-10 left-[2.1rem] w-[2px] origin-top bg-brick wide:hidden" aria-hidden="true" />
          <ol className="relative grid gap-9 wide:grid-cols-5 wide:gap-7">
            {process.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[4.250rem_1fr] gap-5 wide:block">
                <div data-puff className="relative grid h-11 w-17 place-items-center wide:mt-3 wide:h-[5.500rem] wide:w-[8.500rem]">
                  <svg viewBox="-2 -2 104 68" className="absolute inset-0 size-full fill-cream stroke-brick" strokeWidth="2.200" aria-hidden="true">
                    <path d={CLOUD} />
                  </svg>
                  <span className="serif relative pt-1 text-2xl text-brick wide:pt-3 wide:text-[2.4rem]">{i + 1}</span>
                </div>
                <div className="wide:mt-8">
                  <h3 className="serif text-[clamp(1.45rem,1.25rem+0.7vw,1.9rem)]">{p.title}</h3>
                  <p className="mt-2 text-soft">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
