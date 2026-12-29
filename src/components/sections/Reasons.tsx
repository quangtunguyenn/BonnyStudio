"use client";

import { useRef } from "react";
import { Photo } from "@/components/ui/Photo";
import { reasons } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { useScene } from "@/lib/scene";

/** Hình vẽ tay bằng nét, tự vẽ ra khi cuộn tới. */
const drawings: Record<(typeof reasons)[number]["icon"], string[]> = {
  outfit: ["M34 22c4 9 28 9 32 0l18 9-8 17-9-4v34H33V44l-9 4-8-17z", "M50 30v46M50 42h.1M50 53h.1M50 64h.1", "M39 62h5M56 62h5"],
  makeup: ["M22 78 50 50c4-4 10-3 13 0s4 9 0 13L35 91c-9 3-16-4-13-13z", "M55 46c-6-12 2-24 16-30 4 12 9 14 5 25-2 7-7 12-14 13", "M62 40c3-5 6-9 9-12"],
  scene: ["M14 20h72M14 20v68M86 20v68", "M24 20c2 26-1 40 0 58 16 6 38 6 52 0 1-18-2-32 0-58", "M38 66c-7 0-7-10 0-10 1-9 14-10 16-2 9-2 12 12 2 12z"],
  tag: ["M20 24h30l32 32-28 28-34-32z", "M36 36a4.500 4.500 0 1 0 .1 0", "M50 62l12-12M56 68l6-6"],
  pin: ["M50 88s26-24 26-44a26 26 0 0 0-52 0c0 20 26 44 26 44z", "M38 52c-6 0-6-9 1-9 1-8 13-9 15-1 8-2 11 10 2 10z"],
  file: ["M20 26h60v54H20z", "M26 32h48v34H26z", "M26 60l13-13 10 9 8-6 17 14", "M62 41a3.500 3.500 0 1 0 .1 0", "M40 18h34M46 74h9"],
};

export function Reasons() {
  const root = useRef<HTMLElement>(null);
  useScene(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-reason]").forEach((el) => {
        gsap.from(el.querySelectorAll("path"), { drawSVG: "0%", duration: 1.4, stagger: 0.18, ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 86%", once: true } });
      });
    },
    root,
  );
  return (
    <section ref={root} id="vi-sao" className="grid bg-forest text-cream wide:grid-cols-[0.8fr_1fr]">
      <div className="relative aspect-[4/5] overflow-clip wide:aspect-auto">
        <div className="absolute inset-0 overflow-hidden wide:sticky wide:top-0 wide:h-svh">
          <div data-zoom className="absolute inset-0">
            <Photo name="care/hands" alt="Bàn tay bố, tay chị nối xuống bàn tay nhỏ của em bé" sizes="(min-width: 1024px) 45vw, 100vw" focus="50% 60%" />
          </div>
        </div>
      </div>
      <div className="gutter room wide:px-[6vw]">
        <h2 data-split className="serif text-title">Vì sao ba mẹ chọn Bonny</h2>
        <p data-rise className="mt-4 text-lead">Ba mẹ bế con tới, phần còn lại studio lo.</p>
        <ul className="mt-12 grid gap-10 wide:mt-16 wide:gap-14">
          {reasons.map((c) => (
            <li key={c.title} data-reason className="grid grid-cols-[4rem_1fr] items-start gap-5 wide:grid-cols-[5.500rem_1fr] wide:gap-8">
              <svg viewBox="10 10 80 84" className="w-full fill-none stroke-cream" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {drawings[c.icon].map((d) => (
                  <path key={d} d={d} />
                ))}
              </svg>
              <div>
                <h3 className="serif text-head">{c.title}</h3>
                <p className="mt-2 max-w-[30rem]">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
