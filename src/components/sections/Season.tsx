"use client";

import { useRef, useSyncExternalStore } from "react";
import { CloudEdge } from "@/components/ui/CloudEdge";
import { Photo } from "@/components/ui/Photo";
import { season } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { useScene } from "@/lib/scene";
import { chooseService, toggleConcept } from "@/lib/pick";

const cards = [
  { photo: "season/be", focus: "50% 25%", name: "Tết Đinh Mùi", kind: "Cho bé, từ 690K", alt: "Bé gái cài hoa đỏ, mặc đồ Tết thêu hoạ tiết", pick: ["tet-dinh-mui", "baby"] },
  { photo: "season/xuan", focus: "50% 35%", name: "Xuân hoa ngọc ánh", kind: "Cho bé, từ 690K", alt: "Bé gái mặc yếm đỏ cầm cành lựu", pick: ["xuan-hoa", "baby"] },
  { photo: "season/nha", focus: "50% 25%", name: "Phúc xuân mãn đường", kind: "Gia đình, từ 999K", alt: "Gia đình ba thế hệ mặc áo dài xanh ngọc và hồng", pick: ["phuc-xuan", "family"] },
] as const;

const subscribe = () => () => {};
const daysLeft = () => Math.ceil((Date.parse(season.date) - Date.now()) / 86_400_000);

function Lantern({ className }: { className: string }) {
  return (
    <svg data-lantern viewBox="0 0 80 220" className={`pointer-events-none absolute top-0 origin-top fill-none stroke-cream/75 ${className}`} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M40 0V96M28 98h24M28 160h24M40 162v14M34 176v26M40 176v34M46 176v26" />
      <path d="M28 98C0 108 0 150 28 160M52 98c28 10 28 52 0 62M40 98v62M34 98c-14 14-14 48 0 62M46 98c14 14 14 48 0 62" />
    </svg>
  );
}

/** Banner theo mùa. Cánh cửa gỗ mở ra khi cuộn tới, đèn lồng đung đưa theo tốc độ cuộn. */
export function Season() {
  const root = useRef<HTMLElement>(null);
  const days = useSyncExternalStore(subscribe, daysLeft, () => null);

  useScene(
    () => {
      const q = gsap.utils.selector(root);
      const scrollTrigger = { trigger: q("[data-gate]")[0], start: "top 82%", end: "top 12%", scrub: 0.8 };
      gsap.to(q("[data-door=left]"), { xPercent: -101, ease: "power1.inOut", scrollTrigger });
      gsap.to(q("[data-door=right]"), { xPercent: 101, ease: "power1.inOut", scrollTrigger: { ...scrollTrigger } });
      gsap.fromTo(q("[data-gate-photo]"), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { ...scrollTrigger, end: "bottom 60%" } });
      const lanterns = q("[data-lantern]");
      lanterns.forEach((el, i) => gsap.fromTo(el, { rotate: -5 - i }, { rotate: 5 + i, duration: 2.6 + i * 0.5, ease: "sine.inOut", repeat: -1, yoyo: true }));
      q("[data-card]").forEach((el, i) => {
        gsap.from(el, { y: 90 + i * 50, rotate: i - 1 ? (i ? 4 : -4) : 0, autoAlpha: 0, duration: 1.3, scrollTrigger: { trigger: el, start: "top 98%", once: true } });
      });
    },
    root,
  );

  return (
    <section ref={root} id="uu-dai" className="relative z-1 bg-brick text-cream">
      <CloudEdge color="var(--color-brick)" />
      <Lantern className="right-[7%] w-16 wide:w-24" />
      <Lantern className="right-[19%] hidden w-12 wide:block wide:w-16" />
      <div className="gutter pt-14 pb-[calc(var(--room)+3rem)] wide:pt-20">
        <div className="grid gap-5 pr-20 wide:pr-[26%]">
          <h2 data-split className="serif text-hero">Áo mới của con, một tấm ảnh Tết</h2>
          <p data-rise className="max-w-[38rem] text-lead">
            {days !== null && days > 0 && (
              <>
                <strong className="font-semibold">{days} {season.countdown}.</strong>{" "}
              </>
            )}
            Ba concept {season.name} đã dựng xong ở studio, chụp cho bé từ 690K và cho cả nhà từ 999K.
          </p>
        </div>

        <div data-gate className="relative mt-10 aspect-[4/3] overflow-hidden wide:mt-14 wide:aspect-[2.1]">
          <div data-gate-photo className="absolute inset-0">
            <Photo name="season/lan" alt="Bé gái mặc đồ Tết ngồi giữa đầu lân đỏ và đèn lồng" sizes="92vw" focus="50% 72%" />
          </div>
          {(["left", "right"] as const).map((side) => (
            <div key={side} data-door={side} aria-hidden="true" className={`absolute inset-y-0 w-1/2 bg-[#4a2318] ${side === "left" ? "left-0 border-r" : "right-0 border-l"} border-[#2e140d]`}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full fill-none stroke-[#8a4a34]" strokeWidth="2">
                <path vectorEffect="non-scaling-stroke" d="M6 6h88v52H6zM6 66h88v28H6zM12 72h76v16H12zM20.700 6v52M35.300 6v52M50 6v52M64.700 6v52M79.300 6v52M6 19h88M6 45h88M28 19v26M42.600 19v26M57.300 19v26M72 19v26" />
              </svg>
              <span className={`absolute top-[61%] size-5 rounded-full border-2 border-[#d9a55b] ${side === "left" ? "right-3" : "left-3"}`} />
            </div>
          ))}
        </div>

        <ul className="mt-6 grid gap-8 wide:mt-8 wide:grid-cols-3 wide:gap-8">
          {cards.map((c, i) => (
            <li key={c.name} data-card className={i === 1 ? "wide:mt-16" : ""}>
              <a href="#dat-lich" onClick={() => toggleOn(c.pick)} className="group block">
                <span className="relative block aspect-[4/5] overflow-hidden">
                  <span className="absolute inset-0 transition-[scale] duration-1000 ease-soft group-hover:scale-105">
                    <Photo name={c.photo} alt={c.alt} sizes="(min-width: 1024px) 30vw, 92vw" focus={c.focus} />
                  </span>
                </span>
                <span className="serif mt-4 block text-head">{c.name}</span>
                <span className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4">
                  {c.kind}
                  <span className="link">Giữ lịch</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function toggleOn([concept, service]: (typeof cards)[number]["pick"]) {
  chooseService(service);
  toggleConcept(concept, service, true);
}
