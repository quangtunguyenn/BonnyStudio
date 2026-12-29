# Bonny Studio

Website demo cho Bonny Studio, chụp ảnh sơ sinh, baby, sinh nhật và gia đình ở Hoàng Mai (Hà Nội) và Uông Bí. Next.js 16, Tailwind 4, GSAP ScrollTrigger, Lenis. Chỉ có frontend, chưa có backend hay database.

```bash
npm install
npm run dev      # http://localhost:3121
npm run build && npm start
npm run images   # dựng lại ảnh từ photos-data/ (xem scripts/build-images.mjs)
```

## Sửa ở đâu

| Cần đổi | File |
| --- | --- |
| Số điện thoại, địa chỉ, bản đồ, link mạng xã hội | `src/data/site.ts` |
| Mùa ưu đãi: tên, ngày đếm ngược, bật hoặc tắt | `season` trong `src/data/site.ts`; ảnh, tiêu đề và giá trong `src/components/sections/Season.tsx` |
| Buổi chụp, bảng giá, concept, quyền lợi | `src/data/content.ts` |
| Vì sao chọn Bonny, các bước chụp, câu hỏi thường gặp | `reasons`, `process`, `faqs` trong `src/data/content.ts` |
| Điểm Google (5,0) | `google` trong `src/data/site.ts`; cập nhật tay khi điểm trên Google Maps đổi |
| Màu, cỡ chữ, nút, ô nhập, bố cục ảnh concept | `src/app/globals.css` |
| Tên miền | biến môi trường `NEXT_PUBLIC_SITE_URL` |

Thêm concept: khai ảnh trong `scripts/build-images.mjs`, chạy `npm run images -- baby/ten-moi`, rồi thêm một mục vào `concepts`. `paper` là màu phông giấy, lấy theo phông thật trong ảnh.

Ảnh gốc (`photos-data/`) không nằm trong repo. Trình duyệt giữ ảnh 30 ngày: thay ảnh thì đặt tên mới để khách thấy ngay.

## Hiệu ứng

- `src/lib/cloud.ts`: đám mây trong logo. Khung ảnh hero, thước đo và bảng giá đều dùng hình này.
- `Intro.tsx`: logo tự viết ra, màn trắng co lại thành thanh nav, logo thu về đúng chỗ của nó.
- `Header.tsx`: thanh nav nổi, luôn đứng yên khi cuộn.
- `Hero.tsx`: mây nở ra tới khi ảnh phủ kín màn hình.
- `Season.tsx`: cánh cửa gỗ mở theo cuộn, đèn lồng đung đưa.
- `About.tsx`: câu giới thiệu đứng lại cho chữ hiện dần, hiện đủ rồi giữ thêm để kịp đọc.
- `Steps.tsx`: mây leo thước đo chiều cao qua bốn buổi chụp.
- `Concepts.tsx`: phông giấy kéo xuống khi đổi concept.
- `components/providers/Motion.tsx`: hiệu ứng chung (`data-split`, `data-rise`, `data-zoom`, `data-edge`, `data-doodle`).
- Phần giữ màn hình chỉ kéo dài khi cuộn xuống, cuộn lên không phải tua lại (`src/lib/one-way.ts`). Điện thoại chỉ giữ cuộn ở câu giới thiệu.
- `src/lib/scene.ts`: xếp hàng việc dựng hiệu ứng, mỗi khung hình vài mili giây, để màn mở đầu không khựng. Section mới dùng `useScene` thay cho `useGSAP`.
- Hiệu ứng luôn chạy, không theo `prefers-reduced-motion` (yêu cầu của dự án).

## Cần studio xác nhận trước khi chạy thật

- Địa chỉ cơ sở Uông Bí: hồ sơ chưa có, bản đồ đang trỏ vào trung tâm Uông Bí.
- Giá: sơ sinh 999K theo hồ sơ; baby 690K, sinh nhật 690K, gia đình 999K theo các poster studio đã đăng.
- Quyền lợi từng gói ghép từ hồ sơ và poster, cần rà lại, nhất là gói sơ sinh.
- Ảnh gắn với concept "Hoàng tử bé" là suy đoán (bé đội vương miện, số ảnh gốc 166 đến 171), vì poster không ghi tên.
- Câu trả lời trong phần hỏi đáp và các bước của buổi chụp.
- Điểm 5,0 lấy từ trang Google Maps của studio.
- Quyền sử dụng ảnh các bé và gia đình trên website.

## Thêm backend

Nút "Gửi yêu cầu đặt lịch" và "Điều khoản" trong `src/components/sections/Booking.tsx` đang chỉ để trình bày. Khi có backend: đổi nút gửi thành `type="submit"`, xử lý trong `onSubmit`, thêm `src/app/api/dat-lich/route.ts`.
