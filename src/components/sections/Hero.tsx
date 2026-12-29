"use client";

import { useRef } from "react";
import { Photo } from "@/components/ui/Photo";
import { Rating } from "@/components/ui/Rating";
import { CLOUD, cloudPath } from "@/lib/cloud";
import { gsap, NARROW, WIDE } from "@/lib/gsap";
import { useScene } from "@/lib/scene";
import { pinOnce } from "@/lib/one-way";

const RATIO = 1.5; // ảnh hero 3:2
const alt = "Bé sơ sinh mặc đồ cừu trắng ngủ ngon trong chiếc ghế len";

/** Bé ngủ trong đám mây của logo. Cuộn xuống, mây nở ra tới khi ảnh phủ kín màn hình. */
export function Hero() {
  const track = useRef<HTMLElement>(null);

  useScene(
    () => {
      const q = gsap.utils.selector(track);
      const mm = gsap.matchMedia();
      mm.add(WIDE, () => {
        const root = track.current!;
        const [stage, slot, full, img, line] = [".hero-stage", ".hero-slot", ".hero-full", ".hero-full > div", ".hero-line"].map((s) => q(s)[0] as HTMLElement);
        const state = { p: 0 };
        let m = { W: 0, H: 0, u: 1, x: 0, y: 0, grow: 1, w0: 0, x0: 0, y0: 0, w1: 0, x1: 0, y1: 0 };
        const measure = () => {
          const W = stage.clientWidth, H = stage.clientHeight, sw = slot.offsetWidth, sh = slot.offsetHeight;
          const x = slot.offsetLeft, y = slot.offsetTop, u = sw / 100;
          const w0 = sw * 1.35; // khớp .hero-window > div
          const w1 = Math.max(W, H * RATIO) * 1.02;
          m = { W, H, u, x, y, w0, w1, x0: x + sw / 2 - w0 * 0.46, y0: y + sh / 2 - w0 / RATIO / 2, x1: (W - w1) / 2, y1: (H - w1 / RATIO) / 2, grow: Math.max(W / (62 * u), H / (36 * u)) * 1.08 };
          gsap.set(img, { width: w1, height: w1 / RATIO });
          draw();
        };
        const draw = () => {
          const { p } = state;
          const mix = (a: number, b: number, t = p) => a + (b - a) * t;
          const s = mix(1, m.grow, p * p * (1.6 - 0.6 * p));
          // Tâm mây (50, 42) trôi từ ô bên phải về giữa màn hình
          const cx = mix(m.x + 50 * m.u, m.W / 2), cy = mix(m.y + 42 * m.u, m.H / 2);
          const left = cx - 50 * m.u * s, top = cy - 42 * m.u * s, unit = m.u * s;
          // Ảnh luôn phải phủ hết phần mây đang thấy, nếu không sẽ lộ cạnh vuông: thiếu bao nhiêu thì phóng thêm quanh khuôn mặt bé
          const x = mix(m.x0, m.x1), y = mix(m.y0, m.y1), w = mix(m.w0, m.w1), h = w / RATIO;
          const fx = x + w * 0.44, fy = y + h * 0.45;
          const k = Math.max(1, (fx - Math.max(0, left)) / (fx - x), (Math.min(m.W, left + 100 * unit) - fx) / (x + w - fx), (fy - Math.max(0, top)) / (fy - y), (Math.min(m.H, top + 64 * unit) - fy) / (y + h - fy));
          gsap.set(img, { x: fx - (fx - x) * k, y: fy - (fy - y) * k, scale: (w * k) / m.w1 });
          full.style.clipPath = p > 0.995 ? "none" : `path("${cloudPath(left, top, unit)}")`;
          full.style.visibility = p > 0 ? "visible" : "hidden";
          slot.style.visibility = p > 0 ? "hidden" : "";
          gsap.set(line, { x: cx - (m.x + 50 * m.u), y: cy - (m.y + 42 * m.u), scale: s * (1 + p * 0.25), transformOrigin: "50% 65%" });
          line.style.visibility = p > 0.9 ? "hidden" : "visible";
        };
        measure();
        const tl = gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6, onRefreshInit: measure } })
          .to(q("[data-out]"), { y: -90, autoAlpha: 0, stagger: 0.05, duration: 0.3 }, 0)
          .to(state, { p: 1, duration: 0.78, ease: "power1.inOut", onUpdate: draw }, 0.04)
          .fromTo(q("[data-note]"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.14 }, 0.78)
          .to({}, { duration: 0.08 });
        const pin = pinOnce({ track: root, timeline: tl, trigger: tl.scrollTrigger!, rewindAtTop: true });
        return () => {
          pin.release();
          full.removeAttribute("style");
          slot.style.visibility = "";
          line.removeAttribute("style");
        };
      });
      mm.add(NARROW, () => {
        gsap.to(q(".hero-window > div"), { scale: 1.16, ease: "none", scrollTrigger: { trigger: track.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(q("[data-puff]"), { xPercent: 30, ease: "none", scrollTrigger: { trigger: track.current, start: "top top", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    track,
  );

  return (
    <section ref={track} id="top" className="hero-track bg-forest text-cream">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id="cloud-clip" clipPathUnits="objectBoundingBox">
          <path d={CLOUD} transform="scale(0.01 0.015625)" />
        </clipPath>
      </svg>
      <div className="hero-stage gutter">
        {/* Mây vẽ tay trôi phía sau */}
        <svg data-puff viewBox="0 0 100 64" className="drift pointer-events-none absolute top-24 right-[16%] w-20 fill-none stroke-cream/35 wide:top-[14%] wide:right-auto wide:left-[38%] wide:w-36" strokeWidth="1.4" aria-hidden="true">
          <path d="M6 58C2 40 18 30 28 36C30 16 58 12 64 32C78 24 94 38 88 56" strokeLinecap="round" />
        </svg>
        <svg data-puff viewBox="0 0 100 64" className="drift pointer-events-none absolute bottom-[7%] left-[4%] w-20 fill-none stroke-cream/35 [animation-delay:-4s] wide:w-28" strokeWidth="1.6" aria-hidden="true">
          <path d="M8 56C6 42 20 34 30 40C36 22 60 22 66 40C78 34 92 44 90 56" strokeLinecap="round" />
        </svg>

        <div className="relative z-3 grid justify-items-start gap-6 wide:gap-8">
          <h1 data-out className="serif hero-rise text-hero leading-[1.04]">
            <span>Con chỉ</span>
            <span>bé xíu thế này</span>
            <span>một lần thôi</span>
          </h1>
          <p data-out className="hero-fade max-w-[33rem] text-lead">
            Bonny chụp ảnh sơ sinh, baby, sinh nhật và gia đình ở Hoàng Mai, Hà Nội và Uông Bí. Sơ sinh trọn gói từ 999K, đồ cho con đã có sẵn.
          </p>
          <div data-out className="hero-fade flex flex-wrap gap-x-7 gap-y-3">
            <a href="#dat-lich" className="btn btn-cream">Đặt lịch chụp</a>
            <a href="#concept" className="link inline-flex min-h-13 items-center">Xem các concept</a>
          </div>
          <div data-out className="hero-fade">
            <Rating />
          </div>
        </div>

        <div className="hero-slot">
          <div className="hero-window">
            <div>
              <Photo name="hero/sheep" alt={alt} sizes="(min-width: 1024px) 70vw, 130vw" priority />
            </div>
          </div>
          <svg viewBox="0 0 100 64" className="hero-line pointer-events-none z-1 fill-none stroke-cream" aria-hidden="true">
            <path d={CLOUD} pathLength={1} strokeWidth="0.35" />
          </svg>
        </div>

        <div className="hero-full" aria-hidden="true">
          <div>
            <Photo name="hero/sheep" alt="" sizes="105vw" />
          </div>
        </div>
        <p data-note className="absolute right-[7vw] bottom-[21%] z-3 hidden w-[19rem] text-lead text-ink opacity-0 wide:block">
          <strong className="serif block pb-2 text-head text-forest-deep">Little Sheep</strong>
          Một trong các concept sơ sinh ở Bonny. Chụp trọn lúc con ngủ say.
        </p>
      </div>
    </section>
  );
}
