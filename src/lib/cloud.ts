/** Đám mây trong logo Bonny, vẽ trong khung 100 × 64. Mọi khung mây trên trang đều lấy từ đây. */
const SHAPE: [string, ...number[]][] = [
  ["M", 16, 64],
  ["A", 16, 13.2, 32.3],
  ["A", 17, 32.8, 13.2],
  ["A", 22, 73.9, 15.1],
  ["A", 17, 92.8, 34.6],
  ["A", 16, 84, 64],
];

/** Đường mây đặt tại (x, y), mỗi đơn vị dài `u` px. */
export function cloudPath(x = 0, y = 0, u = 1) {
  const p = (px: number, py: number) => `${(x + px * u).toFixed(2)} ${(y + py * u).toFixed(2)}`;
  return (
    SHAPE.map(([kind, ...n]) => {
      if (kind === "M") return `M${p(n[0], n[1])}`;
      const r = (n[0] * u).toFixed(2);
      return `A${r} ${r} 0 0 1 ${p(n[1], n[2])}`;
    }).join("") + "Z"
  );
}
export const CLOUD = cloudPath();
