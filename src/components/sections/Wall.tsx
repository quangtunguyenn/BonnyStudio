"use client";

import { useRef } from "react";
import { Doodle } from "@/components/ui/Doodle";
import { Photo, ratioOf, type PhotoName } from "@/components/ui/Photo";
import { Rating } from "@/components/ui/Rating";
import { site } from "@/data/site";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useScene } from "@/lib/scene";

const rows: PhotoName[][] = [
  ["wall/tet", "wall/cookies", "wall/phuc-xuan", "wall/astro", "wall/autumn", "wall/sheep", "wall/special", "wall/polaroid", "wall/smiles", "wall/van-phuc"],
  ["wall/xuan-hoa", "wall/vacation", "wall/cuddly", "wall/one", "wall/time", "wall/birdy", "wall/scallop", "wall/loading", "wall/trung-thu", "wall/sweet"],
];

/** Tường bài đăng thật của studio trên Facebook. Hai hàng trôi ngược nhau, cuộn nhanh thì trôi nhanh. */
export function Wall() {
  const root = useRef<HTMLElement>(null);
  useScene(
    () => {
      const loops = gsap.utils.toArray<HTMLElement>("[data-lane]").map((lane, i) => gsap.fromTo(lane, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 70, ease: "none", repeat: -1, paused: true }));
      const rush = { v: 1 };
      const apply = () => loops.forEach((l) => l.timeScale(rush.v));
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => loops.forEach((l) => (self.isActive ? l.play() : l.pause())),
        onUpdate: (self) => {
          rush.v = 1 + Math.min(6, Math.abs(self.getVelocity()) / 350);
          apply();
          gsap.to(rush, { v: 1, duration: 1.4, overwrite: true, onUpdate: apply });
        },
      });
    },
    root,
  );

  return (
    <section ref={root} className="grain relative overflow-clip bg-cream py-(--room)">
      <Doodle name="butterfly" className="absolute top-[7%] right-[6%] w-14 text-brick wide:right-[44%] wide:w-20" />
      <div className="gutter grid gap-6 wide:grid-cols-[1.2fr_1fr] wide:items-end wide:gap-16">
        <h2 data-split className="serif max-w-[15ch] text-title">Những bộ ảnh Bonny đã đăng</h2>
        <div data-rise className="grid justify-items-start gap-4">
          <p className="max-w-[34rem] text-lead text-soft">Đây đều là bài thật trên trang của studio, chụp với các bé và gia đình thật. Ba mẹ vào Facebook xem trọn bộ, hoặc đọc đánh giá trước khi đặt.</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <a href={site.facebook} target="_blank" rel="noreferrer" className="btn btn-forest">Xem trang Facebook</a>
            <Rating />
          </div>
        </div>
      </div>
      <div className="mt-12 grid gap-4 wide:mt-16 wide:gap-6">
        {rows.map((row, r) => (
          <div key={r} data-lane className="flex w-max will-change-transform">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex gap-4 pr-4 wide:gap-6 wide:pr-6">
                {row.map((name) => (
                  <li key={name} className="relative h-52 overflow-hidden rounded-lg shadow-[0_6px_20px_rgb(60_45_25/0.13)] wide:h-[21rem]" style={{ aspectRatio: ratioOf(name) }}>
                    <Photo name={name} alt={copy ? "" : "Bài đăng của Bonny Studio"} sizes="(min-width: 1024px) 22rem, 14rem" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
