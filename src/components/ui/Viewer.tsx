"use client";

import { useEffect, useRef } from "react";
import { lockScroll } from "@/components/providers/SmoothScroll";
import { ArrowIcon } from "@/components/icons";
import { Photo, ratioOf } from "@/components/ui/Photo";
import type { Concept } from "@/data/content";

/** Hộp xem ảnh lớn của một concept. Phím mũi tên để chuyển, Esc hoặc bấm nền để đóng. */
export function Viewer({ concept, index, onChange }: { concept: Concept; index: number | null; onChange: (i: number | null) => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const count = concept.photos.length;
  const step = (d: number) => index !== null && onChange((index + d + count) % count);

  useEffect(() => {
    if (!open) return;
    const dialog = box.current!;
    dialog.showModal();
    lockScroll(true);
    return () => {
      dialog.close();
      lockScroll(false);
    };
  }, [open]);

  const photo = open ? concept.photos[index] : null;
  return (
    <dialog ref={box} aria-label={`Ảnh ${concept.name}`} className="viewer" data-lenis-prevent onClose={() => onChange(null)} onKeyDown={(e) => (e.key === "ArrowRight" ? step(1) : e.key === "ArrowLeft" && step(-1))}>
      {photo && (
        <div className="grid h-full grid-rows-[minmax(0,1fr)_auto] gap-4 p-4">
          <div className="relative" onClick={() => onChange(null)}>
            <Photo key={photo.name} name={photo.name} alt={photo.alt} sizes={`min(100vw, ${Math.round(ratioOf(photo.name) * 86)}vh)`} className="!object-contain" />
          </div>
          <div className="flex items-center justify-between gap-4 wide:justify-center wide:gap-10">
            <button type="button" aria-label="Ảnh trước" onClick={() => step(-1)} className="grid size-12 place-items-center">
              <ArrowIcon className="size-7 rotate-180" />
            </button>
            <button type="button" onClick={() => onChange(null)} className="btn btn-cream">Đóng</button>
            <button type="button" aria-label="Ảnh sau" onClick={() => step(1)} className="grid size-12 place-items-center">
              <ArrowIcon className="size-7" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
