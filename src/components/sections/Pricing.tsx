"use client";

import { useRef } from "react";
import { Doodle } from "@/components/ui/Doodle";
import { Photo } from "@/components/ui/Photo";
import { packages } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { useScene } from "@/lib/scene";
import { chooseService } from "@/lib/pick";

/** Bảng giá dạng thực đơn: mỗi dòng một gói, ảnh trong khung mây, giá đếm lên khi cuộn tới. */
export function Pricing() {
  const root = useRef<HTMLElement>(null);
  useScene(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
        const q = gsap.utils.selector(row);
        const price = q("[data-price]")[0];
        const count = { v: 0 };
        const end = parseInt(price.textContent!, 10);
        gsap
          .timeline({ scrollTrigger: { trigger: row, start: "top 90%", once: true } })
          .from(q("[data-rule]"), { scaleX: 0, transformOrigin: "0 50%", duration: 1.2, ease: "power3.inOut" })
          .from(q("[data-cloud]"), { scale: 0, rotate: -12, duration: 1.1, ease: "back.out(1.5)" }, 0.1)
          .to(count, { v: end, duration: 1.3, ease: "power2.out", onUpdate: () => void (price.textContent = `${Math.round(count.v)}K`) }, 0.1);
      });
    },
    root,
  );
  return (
    <section ref={root} id="bang-gia" className="grain gutter room relative">
      <Doodle name="bow" className="absolute top-[4.500rem] right-[8%] w-16 text-brick wide:top-28 wide:w-28" />
      <h2 data-split className="serif max-w-[16ch] text-title">Bảng giá từng buổi chụp</h2>
      <ul className="mt-10 wide:mt-16">
        {packages.map((p) => (
            <li key={p.id} data-row className="group relative grid grid-cols-[5.500rem_1fr] items-center gap-x-5 gap-y-4 py-7 wide:grid-cols-[10rem_1.1fr_1.3fr_auto_auto] wide:gap-x-10 wide:py-8">
              <span data-rule className="absolute inset-x-0 top-0 h-px bg-forest/35" aria-hidden="true" />
              <span data-cloud className="relative aspect-[100/64] w-full [clip-path:url(#cloud-clip)]">
                <span className="absolute inset-0 transition-[scale] duration-1000 ease-soft group-hover:scale-110">
                  <Photo name={p.photo.name} alt="" focus={p.photo.focus} sizes="(min-width: 1024px) 12rem, 6rem" />
                </span>
              </span>
              <h3 className="serif text-head">{p.name}</h3>
              <ul className="col-span-2 grid gap-1 text-soft wide:col-span-1">
                {p.includes.map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-[0.4em] size-4 shrink-0 fill-none stroke-forest" strokeWidth="1.900" strokeLinecap="round" strokeLinejoin="round"><path d="M2.500 8.800l3.500 3.500L13.500 4" /></svg>
                    {t}
                  </li>
                ))}
                {p.note && <li className="pl-[1.650rem] text-bear">{p.note}</li>}
              </ul>
              <p className="flex items-baseline gap-2 wide:min-w-[11rem] wide:justify-end">
                <span className="text-soft">từ</span>
                <span data-price className="serif text-[clamp(2.4rem,3.6vw,3.75rem)] leading-none text-forest tabular-nums">{p.price}</span>
              </p>
              <a href="#dat-lich" onClick={() => chooseService(p.id)} aria-label={`Đặt gói ${p.name}`} className="btn btn-forest justify-self-end">
                Đặt gói này
              </a>
            </li>
        ))}
      </ul>
      <p className="border-t border-forest/35 pt-6 text-soft">Đây là giá khởi điểm, thay đổi theo concept và số người chụp. Nhắn studio để có giá chính xác cho buổi của bạn.</p>
    </section>
  );
}
