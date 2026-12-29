"use client";

import { useEffect, useRef, useState } from "react";
import { lockScroll } from "@/components/providers/SmoothScroll";
import { season, site } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";

const left = [
  { href: "#ve-bonny", label: "Về chúng tôi" },
  { href: "#concept", label: "Concept" },
  ...(season.active ? [{ href: "#uu-dai", label: "Ưu đãi" }] : [{ href: "#buoi-chup", label: "Buổi chụp" }]),
];
const right = [
  { href: "#bang-gia", label: "Bảng giá" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
  { href: "#co-so", label: "Cơ sở" },
];

/** Thanh nav nổi bo tròn, luôn đứng yên khi cuộn. data-nav-bar và data-nav-logo là đích của màn mở đầu (Intro.tsx). */
export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(progress.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  });

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div ref={progress} aria-hidden="true" className="fixed inset-x-0 top-0 z-52 h-[3px] origin-left scale-x-0 bg-brick" />
      <header className="pointer-events-none fixed inset-x-0 top-(--bar-gap) z-50 px-3 wide:px-[clamp(1.25rem,5vw,5.5rem)]">
        <div data-nav-bar className="nav-bar pointer-events-auto mx-auto grid h-(--bar) max-w-[92rem] grid-cols-[1fr_auto_1fr] items-center gap-3 pr-2 pl-2.5 text-forest wide:gap-8 wide:pr-3 wide:pl-9">
          <nav aria-label="Chính" className="hidden items-center gap-[clamp(1.1rem,2.3vw,2.5rem)] wide:flex">
            {left.map((l) => (
              <a key={l.href} href={l.href} data-nav-item className="nav-link">
                {l.label}
              </a>
            ))}
          </nav>
          <button ref={toggle} type="button" data-nav-item aria-expanded={open} aria-controls="menu" aria-label={open ? "Đóng menu" : "Mở menu"} onClick={() => setOpen(!open)} className="grid size-11 place-items-center wide:hidden">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-7" aria-hidden="true">
              <path d="M4 8.500h16" className={`origin-center transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <path d="M4 15.500h16" className={`origin-center transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </svg>
          </button>
          <a href="#top" aria-label="Bonny Studio, về đầu trang" onClick={() => setOpen(false)}>
            <span data-nav-logo className="logo w-[5.250rem] wide:w-[6.250rem]" />
          </a>
          <div className="flex items-center justify-end gap-[clamp(1.1rem,2.3vw,2.5rem)]">
            {right.map((l) => (
              <a key={l.href} href={l.href} data-nav-item className="nav-link hidden wide:block">
                {l.label}
              </a>
            ))}
            <a href="#dat-lich" data-nav-item onClick={() => setOpen(false)} className="nav-cta">
              Đặt lịch
            </a>
          </div>
        </div>
      </header>
      <div id="menu" inert={!open} className={`gutter fixed inset-0 z-45 flex flex-col justify-center gap-7 overflow-y-auto bg-forest pt-(--head) pb-8 text-cream transition-[clip-path] duration-700 ease-soft wide:hidden ${open ? "[clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)]"}`}>
        <nav aria-label="Menu điện thoại" className="grid">
          {[...left, ...right].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="serif border-b border-cream/25 py-3 text-[clamp(1.7rem,7.500vw,2.3rem)]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href={`tel:${site.phone}`} className="link self-start text-lead">
          Gọi {site.phoneDisplay}
        </a>
      </div>
    </>
  );
}
