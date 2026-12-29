"use client";

import { gsap, NARROW, ScrollTrigger, SplitText, useGSAP, WIDE } from "@/lib/gsap";
import { schedule, scheduleEach } from "@/lib/scene";

const all = (s: string) => gsap.utils.toArray<HTMLElement>(s);

/**
 * Hiệu ứng cuộn dùng chung, gắn bằng thuộc tính:
 * data-split tiêu đề hiện từng dòng · data-rise khối trồi lên · data-zoom ảnh trôi chậm trong khung · data-edge mép mây nhô lên · data-doodle hình vẽ tay
 */
export function Motion() {
  useGSAP((ctx) => {
    const mm = gsap.matchMedia();
    const stop = [
      scheduleEach(ctx, all("[data-edge]"), (el) => {
        gsap.fromTo(el, { yPercent: 75 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom 55%", scrub: true } });
      }),
      scheduleEach(ctx, all("[data-doodle]"), (el, i) => {
        gsap.from(el.querySelectorAll("path"), { drawSVG: "0%", duration: 1.5, stagger: 0.25, ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 94%", once: true } });
        gsap.fromTo(el, { rotate: -5 }, { rotate: 6, duration: 2.8 + (i % 3) * 0.6, ease: "sine.inOut", repeat: -1, yoyo: true, scrollTrigger: { trigger: el, toggleActions: "play pause resume pause" } });
      }),
    ];

    mm.add({ wide: WIDE, narrow: NARROW }, (c) => {
      const wide = c.conditions?.wide;
      const undo = [
        scheduleEach(c, all("[data-split]"), (el) => {
          SplitText.create(el, {
            type: "lines",
            autoSplit: true,
            onSplit: (s) => gsap.from(s.lines, { y: wide ? 60 : 24, autoAlpha: 0, rotate: wide ? 1.5 : 0, transformOrigin: "0 100%", duration: wide ? 1.2 : 0.8, stagger: 0.1, scrollTrigger: { trigger: el, start: wide ? "top 84%" : "top 94%", once: true } }),
          });
        }),
        scheduleEach(c, all("[data-rise]"), (el) => {
          gsap.from(el, { y: wide ? 48 : 20, autoAlpha: 0, duration: wide ? 1.1 : 0.7, delay: wide ? Number(el.dataset.rise) || 0 : 0, clearProps: "transform", scrollTrigger: { trigger: el, start: wide ? "top 88%" : "top 96%", once: true } });
        }),
        scheduleEach(c, all("[data-zoom]"), (el) => {
          gsap.fromTo(el, { scale: 1.14, yPercent: -3 }, { scale: 1.04, yPercent: 2, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        }),
      ];
      return () => undo.forEach((f) => f());
    });

    // Font tải xong làm trang cao thấp khác đi: đo lại, sau khi mọi thứ đã dựng
    document.fonts?.ready.then(() => schedule(() => ScrollTrigger.refresh()));
    return () => {
      stop.forEach((f) => f());
      mm.revert();
    };
  });
  return null;
}
