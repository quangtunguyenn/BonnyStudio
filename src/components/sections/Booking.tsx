"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { concepts, services } from "@/data/content";
import { branches, site } from "@/data/site";
import { chooseService, toggleConcept, usePick } from "@/lib/pick";

const label = "block font-semibold text-forest-deep";

/**
 * Form đặt lịch. Theo yêu cầu, nút "Gửi" và "Điều khoản" chỉ để trình bày: bấm không có gì xảy ra, chỉ ô tick hoạt động.
 * Khi có backend: đổi nút gửi thành type="submit" và xử lý trong onSubmit.
 */
export function Booking() {
  const { service, concepts: chosen } = usePick();
  const [branch, setBranch] = useState<string>(branches[0].id);
  const [agreed, setAgreed] = useState(false);

  return (
    <section id="dat-lich" className="grain bg-wool wide:grid wide:grid-cols-[0.72fr_1fr]">
      <div className="relative aspect-[5/4] overflow-clip wide:aspect-auto">
        <div className="absolute inset-0 overflow-hidden wide:sticky wide:top-0 wide:h-svh">
          <div data-zoom className="absolute inset-0">
            <Photo name="book/yawn" alt="Bé sơ sinh đội mũ cừu, đeo kính tròn, đang ngáp" sizes="(min-width: 1024px) 42vw, 100vw" focus="50% 30%" />
          </div>
        </div>
      </div>
      <form onSubmit={(e) => e.preventDefault()} className="gutter room grid content-center gap-8 wide:px-[6vw]">
        <div className="grid gap-4">
          <h2 data-split className="serif text-title">Đặt lịch cho con</h2>
          <p className="max-w-[36rem] text-lead text-soft">
            Cần lịch gấp, ba mẹ gọi <a href={`tel:${site.phone}`} className="link whitespace-nowrap text-forest">{site.phoneDisplay}</a> hoặc nhắn <a href={site.zalo} target="_blank" rel="noreferrer" className="link text-forest">Zalo</a>.
          </p>
        </div>

        <fieldset>
          <legend className={label}>Loại buổi chụp</legend>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {services.map((s) => (
              <label key={s.id} className="choice">
                <input type="radio" name="service" value={s.id} checked={service === s.id} onChange={() => chooseService(s.id)} className="sr-only" />
                {s.short}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={label}>Cơ sở</legend>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {branches.map((b) => (
              <label key={b.id} className="choice">
                <input type="radio" name="branch" value={b.id} checked={branch === b.id} onChange={() => setBranch(b.id)} className="sr-only" />
                {b.name}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <p className={label}>Concept đã chọn</p>
          {chosen.length ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {chosen.map((id) => {
                const c = concepts.find((x) => x.id === id)!;
                return (
                  <li key={id}>
                    <button type="button" onClick={() => toggleConcept(id)} aria-label={`Bỏ concept ${c.name}`} className="flex min-h-11 items-center gap-2.5 rounded-full bg-cream py-2 pr-4 pl-3 font-semibold">
                      <span className="size-5 rounded-full" style={{ background: c.paper }} aria-hidden="true" />
                      {c.name}
                      <svg viewBox="0 0 12 12" className="size-3 stroke-current" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" /></svg>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-2 text-soft">
              Chưa chọn. <a href="#concept" className="link text-forest">Xem các concept</a>, hoặc để Bonny gợi ý.
            </p>
          )}
        </div>

        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>Tên ba mẹ</label>
            <input id="name" name="name" autoComplete="name" placeholder="Ngọc Anh" className="field" />
          </div>
          <div>
            <label htmlFor="phone" className={label}>Số điện thoại hoặc Zalo</label>
            <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="09xx xxx xxx" className="field" />
          </div>
          <div>
            <label htmlFor="date" className={label}>Ngày mong muốn</label>
            <input id="date" name="date" type="date" onFocus={(e) => (e.target.min = new Date().toLocaleDateString("sv-SE"))} className="field" />
          </div>
          <div>
            <label htmlFor="age" className={label}>Tuổi của bé</label>
            <input id="age" name="age" placeholder="12 ngày, 6 tháng, 2 tuổi" className="field" />
          </div>
        </div>

        <div className="grid gap-5">
          <label className="flex items-start gap-4">
            <input type="checkbox" name="agree" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 size-6 shrink-0 accent-forest" />
            <span>Tôi đã đọc và đồng ý với điều khoản và chính sách riêng tư</span>
          </label>
          <button type="button" className="link min-h-11 justify-self-start pl-10 text-left font-normal text-soft">Điều khoản và chính sách riêng tư</button>
          <button type="button" className="btn btn-forest min-h-15 w-full text-lg">Gửi yêu cầu đặt lịch</button>
        </div>
      </form>
    </section>
  );
}
