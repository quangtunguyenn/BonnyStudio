"use client";

import { Fragment, useRef } from "react";
import { CloudEdge } from "@/components/ui/CloudEdge";
import { Doodle } from "@/components/ui/Doodle";
import { Photo, type PhotoName } from "@/components/ui/Photo";
import { gsap, NARROW, WIDE } from "@/lib/gsap";
import { useScene } from "@/lib/scene";
import { pinOnce } from "@/lib/one-way";

/** Câu giới thiệu có ảnh khung mây nằm lẫn trong chữ. */
const story: (string | { photo: PhotoName; focus: string })[] = [
  "Bonny chụp ảnh cho các bé từ những ngày đầu đời",
  { photo: "newborn/diary-4", focus: "50% 35%" },
  "tới cây nến sinh nhật đầu tiên",
  { photo: "step/birthday-2", focus: "28% 35%" },
  "và những dịp cả nhà đông đủ",
  { photo: "family/time-2", focus: "50% 19%" },
];

export function About() {
  const root = useRef<HTMLElement>(null);

  useScene(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add({ wide: WIDE, narrow: NARROW }, (c) => {
        // Câu chữ đứng lại giữa màn hình, cuộn tới đâu chữ đậm lên tới đó; mây phồng ra đúng lượt của nó.
        // Chữ hiện đủ khi còn 45% màn hình nữa mới hết đoạn đứng lại, để kịp đọc trọn câu.
        const wide = c.conditions?.wide;
        const [track, pane] = [q("[data-track]")[0], q("[data-pane]")[0]] as HTMLElement[];
        const head = () => document.querySelector("[data-nav-bar]")!.getBoundingClientRect().bottom;
        const rest = () => Math.max(head() + 8, (window.innerHeight + head() - pane.offsetHeight) / 2);
        const place = () => void (pane.style.top = `${rest()}px`);
        place();
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: track, start: "top 65%", end: () => `bottom ${rest() + pane.offsetHeight + window.innerHeight * 0.45}px`, scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: place },
        });
        q("[data-bit]").forEach((el, i) => {
          if (el.dataset.bit === "photo") tl.from(el, { scale: 0, rotate: -14, duration: 2.4, ease: "back.out(1.6)" }, i);
          else tl.from(el, { opacity: 0.16, duration: 1.6 }, i);
        });
        if (!wide) return;
        const pin = pinOnce({ track, pane, timeline: tl, trigger: tl.scrollTrigger! });
        q("[data-speed]").forEach((el) => {
          const move = Number(el.dataset.speed);
          gsap.fromTo(el, { y: move }, { y: -move, ease: "none", scrollTrigger: { trigger: q("[data-album]")[0], start: "top bottom", end: "bottom top", scrub: true } });
        });
        return pin.release;
      });
      return () => mm.revert();
    },
    root,
  );

  return (
    <section ref={root} id="ve-bonny" className="grain relative z-2 bg-cream">
      <CloudEdge color="var(--color-cream)" />
      <div className="gutter overflow-x-clip pt-20 pb-(--room) wide:pt-24">
        <div data-track className="story-track">
          <div data-pane className="story-pane">
            <Doodle name="bear" className="absolute -top-12 right-0 w-16 text-bear wide:top-0 wide:w-32" />
            <Doodle name="heart" className="absolute right-[6%] bottom-2 hidden w-16 text-brick wide:block" />
            <h2 data-rise className="serif text-head text-forest">Về chúng tôi</h2>
            <p data-story className="serif mt-5 max-w-[24ch] text-[clamp(2.1rem,min(1.2rem+4.4vw,10.5svh),5.75rem)] leading-[1.16] wide:mt-7">
              {story.map((part, i) =>
                typeof part === "string" ? (
                  part.split(" ").map((word, w) => (
                    <Fragment key={`${i}-${w}`}>
                      <span data-bit="word">{word}</span>{" "}
                    </Fragment>
                  ))
                ) : (
                  <Fragment key={part.photo}>
                    <span data-bit="photo" aria-hidden="true" className="relative mx-[0.06em] inline-block h-[0.92em] w-[1.44em] align-[-0.12em] [clip-path:url(#cloud-clip)]">
                      <Photo name={part.photo} alt="" focus={part.focus} sizes="(min-width: 1024px) 9rem, 5rem" />
                    </span>{" "}
                  </Fragment>
                ),
              )}
            </p>
          </div>
        </div>

        <div data-album className="mt-14 grid grid-cols-2 gap-4 wide:mt-24 wide:grid-cols-12 wide:gap-8">
          <div data-speed="50" className="relative col-span-2 aspect-[4/5] overflow-hidden wide:col-span-5">
            <div data-zoom className="absolute inset-0">
              <Photo name="about/sister" alt="Chị gái tết tóc cúi xuống ngắm em bé sơ sinh" sizes="(min-width: 1024px) 38vw, 92vw" focus="50% 40%" />
            </div>
          </div>
          <div className="col-span-2 grid content-center gap-5 py-6 wide:col-span-4 wide:py-0">
            <h3 data-split className="serif text-title wide:text-[clamp(2.2rem,3.2vw,3.6rem)]">Con lớn lên, ảnh ở lại</h3>
            <p data-rise className="text-lead text-soft">
              Khoảnh khắc đầu tiên của con là món quà quý giá nhất của ba mẹ. Bonny làm nghề này để giữ lại món quà đó, bằng những bộ ảnh ấm, sáng và đúng là con.
            </p>
            <p data-rise className="text-lead text-soft">
              Mỗi concept là một góc nhỏ dựng riêng cho các bé, có phông, trang phục và đồ chơi của nó. Studio đón ba mẹ ở Hoàng Mai, Hà Nội và Uông Bí, Quảng Ninh.
            </p>
          </div>
          <div data-speed="110" className="relative aspect-[3/4] overflow-hidden rounded-t-full wide:col-span-3 wide:self-end">
            <Photo name="about/gift" alt="Bé đội vương miện ngồi trong hộp quà bên bóng số 1" sizes="(min-width: 1024px) 23vw, 46vw" focus="52% 55%" />
          </div>
          <div data-speed="-30" className="stamp grid wide:col-span-6 wide:col-start-4 wide:-mt-10">
            <div className="relative min-h-full overflow-hidden wide:aspect-[1.7]">
              <Photo name="about/bears" alt="Bé sơ sinh đội mũ gấu nâu ngủ giữa đàn gấu len" sizes="46vw" focus="62% 50%" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
