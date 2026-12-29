/** Mép mây nối hai phần khác màu, nhô lên khi cuộn tới (data-edge trong Motion.tsx). Đặt trong section có position. */
export function CloudEdge({ color }: { color: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-[clamp(2.75rem,6.5vw,6.5rem)] overflow-hidden">
      <svg data-edge viewBox="0 -18 1440 122" preserveAspectRatio="none" className="absolute bottom-0 left-1/2 h-full w-[max(100%,56rem)] -translate-x-1/2" style={{ color }}>
        <path fill="currentColor" d="M0 104V74A96 72 0 0 1 150 50A128 84 0 0 1 392 44A92 62 0 0 1 560 58A150 96 0 0 1 846 48A104 70 0 0 1 1040 56A132 88 0 0 1 1290 46A110 74 0 0 1 1440 66V104Z" />
      </svg>
    </div>
  );
}
