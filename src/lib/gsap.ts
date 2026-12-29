"use client";

import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 1 });
  // Thanh địa chỉ trên điện thoại ẩn/hiện không làm tính lại toàn bộ hiệu ứng
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Phải khớp với biến thể `wide:` trong globals.css. */
export const WIDE = "(min-width: 1024px) and (orientation: landscape)";
export const NARROW = `not all and ${WIDE}`;

export { gsap, ScrollTrigger, SplitText, useGSAP };

/**
 * Theo yêu cầu, hiệu ứng LUÔN chạy kể cả khi trình duyệt bật "giảm chuyển động":
 * không thêm prefers-reduced-motion ở bất kỳ đâu trong dự án.
 */
