"use client";

import { useRef } from "react";
import { lockScroll } from "@/components/providers/SmoothScroll";
import { gsap, useGSAP } from "@/lib/gsap";
import { settled } from "@/lib/scene";

/** Nét bút đi theo logo (khung 1398 × 835). Nét to hơn chữ, mặt nạ logo cắt lại thành đúng hình logo. time, at: giây. */
const strokes = [
  { d: "M140 330C160 90 390 90 454 235C520 -60 920 -60 1013 250C1130 80 1350 160 1385 345", width: 130, time: 1.05, at: 0.2 },
  { d: "M-60 500H1450", width: 400, time: 0.95, at: 0.8 },
  { d: "M1385 420C1370 640 1290 800 1080 800C900 800 800 700 550 722", width: 150, time: 0.6, at: 1.45 },
  { d: "M90 815L545 715", width: 170, time: 0.5, at: 1.8 },
];

/**
 * Màn mở đầu: logo tự viết ra giữa màn trắng (CSS, chạy ngay khi trang hiện), viết xong thì màn trắng co lại vừa khít thanh nav, logo thu về đúng chỗ của nó.
 * html[data-intro] (layout.tsx) giữ hiệu ứng mở đầu của hero đứng chờ tới lúc màn co lại. Chạm, cuộn hoặc bấm phím thì tua nhanh.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, safe) => {
      const panel = root.current!.querySelector<HTMLElement>("[data-panel]")!;
      const logo = root.current!.querySelector<HTMLElement>("[data-mark]")!;
      // Thanh nav nằm ngoài khung của màn này nên phải tìm từ document
      const home = document.querySelector<HTMLElement>("[data-nav-logo]")!;
      const bar = document.querySelector<HTMLElement>("[data-nav-bar]")!;
      const items = document.querySelectorAll<HTMLElement>("[data-nav-item]");
      const html = document.documentElement;
      lockScroll(true);
      gsap.set(items, { autoAlpha: 0, y: -10 });
      gsap.set(home, { autoAlpha: 0 });
      gsap.set(bar, { "--shade": 0 });

      // Đo lúc bắt đầu bay để luôn khớp thanh nav thật, ở mọi cỡ màn hình
      const frame = () => {
        const b = bar.getBoundingClientRect();
        return `inset(${b.top}px ${window.innerWidth - b.right}px ${window.innerHeight - b.bottom}px ${b.left}px round ${getComputedStyle(bar).borderTopLeftRadius})`;
      };
      const move = { duration: 1.35, ease: "power4.inOut" };
      const tl = gsap
        .timeline({
          paused: true,
          onComplete: () => {
            root.current!.style.display = "none";
            lockScroll(false);
          },
        })
        .fromTo(panel, { clipPath: "inset(0px 0px 0px 0px round 0px)" }, { clipPath: frame, ...move }, 0)
        .to(
          logo,
          {
            x: () => home.getBoundingClientRect().left + home.offsetWidth / 2 - window.innerWidth / 2,
            y: () => home.getBoundingClientRect().top + home.offsetHeight / 2 - window.innerHeight / 2,
            scale: () => home.offsetWidth / logo.offsetWidth,
            ...move,
          },
          0,
        )
        .add(() => html.removeAttribute("data-intro"), 0.35)
        .to(items, { autoAlpha: 1, y: 0, duration: 0.7, stagger: { each: 0.05, from: "center" }, clearProps: "transform,opacity,visibility" }, 0.95)
        // Logo bay đã trùng khít logo thật: đổi chỗ cho nhau
        .set(home, { clearProps: "opacity,visibility" }, 1.36)
        .set(logo, { autoAlpha: 0 }, 1.36)
        .to(bar, { "--shade": 1, duration: 0.8, ease: "power1.out", clearProps: "--shade" }, 1.2)
        .to(panel, { autoAlpha: 0, duration: 0.3 }, 1.4);

      const pens = logo.getAnimations({ subtree: true });
      // Logo viết xong và mọi hiệu ứng bên dưới đã dựng: phần co lại không còn việc nào chen vào
      Promise.allSettled([settled(), ...pens.map((a) => a.finished)]).then(safe!(() => void tl.play()));

      const hurry = () => {
        pens.forEach((a) => a.updatePlaybackRate(3));
        tl.timeScale(2.5);
      };
      const events = ["pointerdown", "wheel", "touchmove", "keydown"] as const;
      events.forEach((e) => window.addEventListener(e, hurry, { passive: true, once: true }));
      return () => {
        events.forEach((e) => window.removeEventListener(e, hurry));
        html.removeAttribute("data-intro");
        lockScroll(false);
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="intro" aria-hidden="true">
      <div data-panel className="fixed inset-x-0 top-0 z-48 h-dvh bg-milk" />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-60 grid h-dvh place-items-center">
        <div data-mark className="logo w-[min(62vw,27rem)] text-forest will-change-transform" style={{ background: "none" }}>
          <svg viewBox="0 0 1398 835" className="size-full fill-none stroke-current">
            {strokes.map((s) => (
              <path key={s.d} d={s.d} pathLength={1} strokeWidth={s.width} className="pen" style={{ animationDuration: `${s.time}s`, animationDelay: `${s.at}s` }} />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}
