"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { faqs } from "@/data/content";
import { site } from "@/data/site";
import { CLOUD } from "@/lib/cloud";
import { ScrollTrigger } from "@/lib/gsap";

/** Hỏi đáp: mở câu nào, ảnh trong khung mây đổi theo câu đó. */
export function Faq() {
  const [open, setOpen] = useState(0);
  const [photo, setPhoto] = useState(0);
  const toggle = (i: number) => {
    setOpen(open === i ? -1 : i);
    setPhoto(i);
  };

  return (
    <section id="hoi-dap" className="grain gutter room grid gap-10 bg-sage wide:grid-cols-[0.8fr_1fr] wide:gap-[6vw]">
      <div className="grid content-start gap-6 wide:sticky wide:top-[calc(var(--head)+2rem)] wide:self-start">
        <h2 data-split className="serif text-title">Ba mẹ hay hỏi</h2>
        <p data-rise className="max-w-[28rem] text-lead">
          Chưa thấy câu của mình? Nhắn <a href={site.zalo} target="_blank" rel="noreferrer" className="link text-forest">Zalo</a> hoặc gọi <a href={`tel:${site.phone}`} className="link whitespace-nowrap text-forest">{site.phoneDisplay}</a>.
        </p>
        <div data-rise className="relative mx-[4%] mt-2 aspect-[100/64] w-[min(88%,26rem)]" aria-hidden="true">
          <div className="absolute inset-0 bg-moss [clip-path:url(#cloud-clip)]">
            {faqs.map((f, i) => (
              <div key={f.q} className={`absolute inset-0 transition-[opacity,scale] duration-900 ease-soft ${photo === i ? "opacity-100" : "scale-112 opacity-0"}`}>
                <Photo name={f.photo.name} alt="" focus={f.photo.focus} sizes="26rem" />
              </div>
            ))}
          </div>
          <svg viewBox="0 0 100 64" className="absolute -inset-[7%] size-[114%] overflow-visible fill-none stroke-forest" strokeWidth="0.5">
            <path d={CLOUD} />
          </svg>
        </div>
      </div>

      <ul className="border-t border-forest/35">
        {faqs.map((f, i) => (
          <li key={f.q} data-rise className="border-b border-forest/35">
            <h3>
              <button type="button" id={`hoi-${i}`} aria-expanded={open === i} aria-controls={`dap-${i}`} onClick={() => toggle(i)} className="group flex w-full items-center justify-between gap-6 py-5 text-left wide:py-6">
                <span className="serif text-[clamp(1.35rem,1.2rem+0.7vw,1.9rem)] transition-colors duration-300 group-hover:text-forest">{f.q}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className={`size-7 shrink-0 text-forest transition-[rotate] duration-700 ease-soft ${open === i ? "rotate-[135deg]" : ""}`}>
                  <path d="M12 4v16M4 12h16" />
                </svg>
              </button>
            </h3>
            {/* Mở đóng xong thì trang cao thấp khác đi: đo lại hiệu ứng của các phần dưới */}
            <div id={`dap-${i}`} role="region" aria-labelledby={`hoi-${i}`} inert={open !== i} onTransitionEnd={(e) => e.propertyName === "grid-template-rows" && open === i && ScrollTrigger.refresh()} className={`grid transition-[grid-template-rows,opacity] duration-700 ease-soft ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}>
              <p className="overflow-hidden">
                <span className="block max-w-[38rem] pb-7">{f.a}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
