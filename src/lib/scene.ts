"use client";

import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Trang có hơn 60 hiệu ứng cuộn. Dựng hết một lượt lúc mở trang sẽ làm khựng màn mở đầu,
 * nên việc dựng được xếp hàng, mỗi khung hình chỉ làm vài mili giây trong lúc logo đang viết.
 */
const BUDGET = 5;
const queue: (() => void)[] = [];
let waiting: (() => void)[] = [];
let running = false;

function run() {
  const start = performance.now();
  while (queue.length && performance.now() - start < BUDGET) queue.shift()!();
  if (queue.length) return void requestAnimationFrame(run);
  running = false;
  waiting.forEach((done) => done());
  waiting = [];
}
function wake() {
  if (running) return;
  running = true;
  requestAnimationFrame(run);
}

/** Xếp một việc vào hàng. Trả về hàm huỷ. */
export function schedule(task: () => void) {
  queue.push(task);
  wake();
  return () => {
    const i = queue.indexOf(task);
    if (i >= 0) queue.splice(i, 1);
  };
}

/** Xong khi mọi hiệu ứng đã dựng. */
export const settled = () =>
  new Promise<void>((done) => {
    waiting.push(done);
    wake();
  });

/** Xếp việc dựng cho từng phần tử, giữ trong ngữ cảnh GSAP để dọn được khi đổi cỡ màn hình. */
export function scheduleEach(ctx: gsap.Context, els: HTMLElement[], setup: (el: HTMLElement, i: number) => void) {
  const cancel = els.map((el, i) => schedule(() => void ctx.add(() => setup(el, i))));
  return () => cancel.forEach((c) => c());
}

/** useGSAP cho một section, nhưng xếp hàng. */
export function useScene(setup: () => void | (() => void), scope: React.RefObject<HTMLElement | null>) {
  useGSAP((ctx) => schedule(() => void ctx.add(setup)), { scope });
}
