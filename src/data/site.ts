/** Thông tin studio, lấy từ hồ sơ khách và trang Google Maps của studio. Sửa ở đây là đổi toàn trang. */
export const site = {
  name: "Bonny Studio",
  description: "Chụp ảnh sơ sinh, baby, sinh nhật và gia đình tại Hoàng Mai, Hà Nội và Uông Bí, Quảng Ninh. Sơ sinh trọn gói từ 999K, có sẵn trang phục và phụ kiện cho bé.",
  phone: "0963679969",
  phoneDisplay: "0963 679 969",
  zalo: "https://zalo.me/0963679969",
  messenger: "https://m.me/61583466569243",
  facebook: "https://www.facebook.com/profile.php?id=61583466569243",
  /** Điểm trên Google Maps, xem ngày 29/12/2026. Cập nhật khi điểm thay đổi. */
  google: { score: "5,0", link: "https://maps.app.goo.gl/ouJe32WMkcc2bowWA" },
} as const;

export const branches = [
  {
    id: "hanoi",
    name: "Hà Nội",
    address: "TT 02, 609 Trương Định, Hoàng Mai, Hà Nội",
    note: "Gần Hai Bà Trưng và Thanh Xuân.",
    link: "https://maps.app.goo.gl/ouJe32WMkcc2bowWA",
    action: "Chỉ đường",
    embed: "https://www.google.com/maps?q=609+Tr%C6%B0%C6%A1ng+%C4%90%E1%BB%8Bnh,+Ho%C3%A0ng+Mai,+H%C3%A0+N%E1%BB%99i&hl=vi&z=16&output=embed",
  },
  {
    id: "uongbi",
    name: "Uông Bí",
    // TODO(studio): hồ sơ chưa có địa chỉ cụ thể của cơ sở này, bản đồ đang trỏ vào trung tâm Uông Bí
    address: "Uông Bí, Quảng Ninh",
    note: "Nhắn Zalo để studio gửi vị trí chính xác.",
    link: site.zalo,
    action: "Nhắn Zalo hỏi đường",
    embed: "https://www.google.com/maps?q=U%C3%B4ng+B%C3%AD,+Qu%E1%BA%A3ng+Ninh&hl=vi&z=13&output=embed",
  },
] as const;

/** Ưu đãi theo mùa. Hết mùa: đổi nội dung ở đây, hoặc đặt active: false để ẩn cả phần này. */
export const season = {
  active: true,
  name: "Tết Đinh Mùi",
  /** Mùng 1 Tết, dùng để đếm ngược. Qua ngày này dòng đếm tự ẩn. */
  date: "2027-02-06T00:00:00+07:00",
  countdown: "ngày nữa là Tết",
} as const;

// Tên miền riêng nếu đã đặt, không thì lấy tên miền Vercel cấp cho dự án
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const host = process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3121");
