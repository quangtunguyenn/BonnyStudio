"use client";

import { useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { Viewer } from "@/components/ui/Viewer";
import { concepts, services, type Concept, type ServiceId } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { toggleConcept, usePick } from "@/lib/pick";

const inGroup = (g: ServiceId) => concepts.filter((c) => c.group === g);

/** Phòng chọn concept: mỗi concept là một cuộn phông giấy, bấm là phông mới kéo xuống phủ phông cũ. */
export function Concepts() {
  const root = useRef<HTMLElement>(null);
  const [sheets, setSheets] = useState<Concept[]>([concepts[0]]);
  const [viewing, setViewing] = useState<number | null>(null);
  const { concepts: chosen } = usePick();
  const current = sheets[sheets.length - 1];

  const show = (c: Concept) => c.id !== current.id && setSheets([current, c]);

  useGSAP(
    (_, safe) => {
      const sheet = root.current!.querySelector<HTMLElement>(`[data-sheet="${current.id}"]`)!;
      const parts = gsap.utils.selector(sheet);
      const first = sheets.length === 1;
      const drop = gsap.timeline({
        paused: first,
        onComplete: safe!(() => setSheets((s) => (s.length > 1 ? [s[s.length - 1]] : s))),
      });
      drop
        .fromTo(parts("[data-paper]"), { yPercent: -102 }, { yPercent: 0, duration: 1.05, ease: "power3.inOut" })
        .fromTo(parts(".layout > button"), { y: -70, autoAlpha: 0, rotate: (i) => (i % 2 ? 3 : -3) }, { y: 0, autoAlpha: 1, rotate: 0, duration: 0.95, stagger: 0.08, ease: "back.out(1.3)" }, 0.55)
        .fromTo(parts("[data-text]"), { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.07 }, 0.65);
      if (first && !root.current!.dataset.seen) {
        gsap.timeline({ scrollTrigger: { trigger: "[data-stage]", start: "top 72%", once: true, onEnter: () => ((root.current!.dataset.seen = "1"), drop.play()) } });
      } else drop.progress(first ? 1 : 0);
    },
    { scope: root, dependencies: [current.id] },
  );

  return (
    <section ref={root} id="concept" className="grain relative bg-wool pt-(--room)">
      <div className="gutter grid gap-5 wide:grid-cols-[1.2fr_1fr] wide:items-end wide:gap-16">
        <h2 data-split className="serif text-title">Chọn phông trước, tới nơi chỉ việc chụp</h2>
        <p data-rise className="max-w-[34rem] text-lead text-soft">
          Ưng concept nào, ba mẹ bấm chọn. Bonny ghi sẵn vào phiếu đặt lịch ở cuối trang, chọn vài cái để cân nhắc cũng được.
        </p>
      </div>

      <div className="mt-9 grid gap-4 wide:mt-12">
        <div role="group" aria-label="Loại buổi chụp" className="gutter flex justify-between gap-x-2 sm:justify-start sm:gap-x-9 wide:gap-x-10">
          {services.map((s) => (
            <button key={s.id} type="button" aria-pressed={current.group === s.id} onClick={() => current.group !== s.id && show(inGroup(s.id)[0])} className={`serif relative min-h-11 py-1.5 text-[clamp(1.2rem,5.300vw,1.65rem)] whitespace-nowrap wide:text-head transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-forest after:transition-transform after:duration-500 ${current.group === s.id ? "text-forest" : "text-soft after:scale-x-0 hover:text-forest"}`}>
              {s.short}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Concept" className="gutter flex flex-wrap gap-2 pb-5">
          {inGroup(current.group).map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === current.id} onClick={() => show(c)} className={`flex min-h-11 items-center gap-2 rounded-full border-[1.5px] py-1.5 pr-3.5 pl-2.5 text-[0.925rem] font-semibold whitespace-nowrap wide:gap-2.5 wide:py-2 wide:pr-5 wide:pl-3 wide:text-base transition-colors duration-300 ${c.id === current.id ? "border-forest bg-forest text-cream" : "border-forest/25 hover:border-forest"}`}>
              <span className="size-5 rounded-full border border-cream/60" style={{ background: c.paper }} aria-hidden="true" />
              {c.name}
              {chosen.includes(c.id) && <svg viewBox="0 0 16 16" role="img" aria-label="đã chọn" className="size-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.500l3.500 3.500L13 4.500" /></svg>}
            </button>
          ))}
        </div>
      </div>

      <div className="px-2 wide:px-5">
        <div className="roll relative z-2" aria-hidden="true" />
      </div>
      <div data-stage className="stage relative -mt-3.5 overflow-clip wide:h-[max(40rem,min(92svh,58rem))]">
        {sheets.map((c, layer) => (
          <div key={c.id} data-sheet={c.id} className="sheet px-5 wide:px-10" inert={layer < sheets.length - 1}>
            <div data-paper className="absolute inset-x-5 inset-y-0 wide:inset-x-10">
              <div className="paper" style={{ backgroundColor: c.paper }} />
            </div>
            <div className={`relative grid content-start gap-7 px-4 pt-12 pb-12 sm:px-8 wide:h-full wide:grid-cols-[0.62fr_1fr] wide:grid-rows-1 wide:content-stretch wide:items-center wide:gap-12 wide:px-[4vw] wide:py-16 ${c.dark ? "text-cream" : "text-ink"}`}>
              <div className="grid justify-items-start gap-3 wide:gap-5">
                <h3 data-text className="serif text-title wide:text-[clamp(2.5rem,4.2vw,4.75rem)]">{c.name}</h3>
                <p data-text className="text-lead">{c.text}</p>
                <button data-text type="button" aria-pressed={chosen.includes(c.id)} onClick={() => toggleConcept(c.id, c.group)} className={`btn mt-1 ${c.dark ? "btn-cream" : "btn-forest"}`}>
                  {chosen.includes(c.id) ? "Đã chọn, bấm để bỏ" : "Chọn concept này"}
                </button>
              </div>
              <div className="min-h-0 wide:h-full">
                <div className={`layout layout-${c.layout} mx-auto`}>
                  {c.photos.map((p, i) => (
                    <button key={p.name} type="button" aria-label={`Xem lớn: ${p.alt}`} onClick={() => setViewing(i)}>
                      <Photo name={p.name} alt={p.alt} focus={p.focus} sizes="(min-width: 1024px) 28vw, 50vw" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="h-(--room)" />
      <Viewer concept={current} index={viewing} onChange={setViewing} />
    </section>
  );
}
