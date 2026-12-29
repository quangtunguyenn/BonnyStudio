import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ảnh ít đổi: trình duyệt giữ 30 ngày, lần vào sau không tải lại
  headers: async () => [{ source: "/:file(.*\\.(?:avif|webp|jpg|png|svg|ico))", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] }],
  // Trang đơn: nhúng CSS vào HTML để bỏ một lượt tải chặn hiển thị
  experimental: { inlineCss: true },
  images: {
    // Ảnh đã dựng sẵn từng cỡ bằng `npm run images`; các cỡ phải khớp WIDTHS trong scripts/build-images.mjs
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 640, 828, 1080, 1440, 1920],
    imageSizes: [240],
  },
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
