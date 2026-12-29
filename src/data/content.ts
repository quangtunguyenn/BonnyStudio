import type { PhotoName } from "@/components/ui/Photo";

export type ServiceId = "newborn" | "baby" | "birthday" | "family";
type Shot = { name: PhotoName; alt: string; focus?: string };

/** Bốn buổi chụp, xếp theo thứ tự bé lớn lên. */
export const services: { id: ServiceId; name: string; short: string; title: string; text: string; photos: [Shot, Shot] }[] = [
  {
    id: "newborn",
    name: "Sơ sinh",
    short: "Sơ sinh",
    title: "Những ngày con chỉ ăn và ngủ",
    text: "Bàn tay nắm chặt, cái ngáp, dáng cuộn tròn như còn trong bụng mẹ. Bonny chụp trọn gói, có sẵn mũ, chăn len và đạo cụ nhỏ xíu cho con.",
    photos: [
      { name: "step/newborn", alt: "Bé sơ sinh đội mũ len trắng ngủ gối đầu lên tay", focus: "50% 30%" },
      { name: "step/newborn-2", alt: "Bàn tay bé đặt trong lòng bàn tay bố mẹ" },
    ],
  },
  {
    id: "baby",
    name: "Baby theo concept",
    short: "Baby",
    title: "Biết ngồi, biết cười, biết nghịch",
    text: "Gấu con đêm Giáng sinh, thỏ trắng, chiều thu đầy lá. Mỗi concept là một góc phim trường dựng sẵn, ba mẹ xem trước rồi chọn.",
    photos: [
      { name: "step/baby", alt: "Bé đội mũ gấu nâu ngồi cười bên cây thông", focus: "52% 60%" },
      { name: "step/baby-2", alt: "Bé gái đeo bịt tai lông trắng cười tươi", focus: "50% 30%" },
    ],
  },
  {
    id: "birthday",
    name: "Sinh nhật, thôi nôi",
    short: "Sinh nhật",
    title: "Cây nến đầu tiên",
    text: "Tiệm bánh quy, Hoàng tử bé, bữa tiệc với cả đàn gấu bông. Bánh, nến và bóng bay đã bày sẵn, con chỉ việc làm nhân vật chính.",
    photos: [
      { name: "step/birthday", alt: "Bé gái đội mũ sinh nhật bên gấu vàng và bóng số 2", focus: "50% 25%" },
      { name: "step/birthday-2", alt: "Bé trai đội vương miện bên gấu bông và cây nến len", focus: "28% 30%" },
    ],
  },
  {
    id: "family",
    name: "Gia đình",
    short: "Gia đình",
    title: "Cả nhà vào chung một khung hình",
    text: "Ông bà, bố mẹ, anh chị em. Chụp gia đình được tặng trang điểm và làm tóc cho mẹ.",
    photos: [
      { name: "step/family", alt: "Gia đình bốn người mặc áo dài trắng ngà", focus: "50% 12%" },
      { name: "step/family-2", alt: "Bố mẹ mặc áo len kem ngồi cạnh bóng bay đỏ", focus: "50% 30%" },
    ],
  },
];

/** Bảng giá (photo: ảnh trong khung mây nằm ngang, chọn ảnh có đủ mặt mọi người trong dải ngang): giá khởi điểm và quyền lợi theo hồ sơ và các poster studio đã đăng. */
export const packages: { id: ServiceId; name: string; price: string; photo: Omit<Shot, "alt">; includes: string[]; note?: string }[] = [
  { id: "newborn", name: "Sơ sinh trọn gói", price: "999K", photo: { name: "step/newborn", focus: "50% 20%" }, includes: ["Chụp trọn gói tại studio", "Trang phục, phụ kiện cho bé"] },
  { id: "baby", name: "Baby theo concept", price: "690K", photo: { name: "step/baby", focus: "50% 30%" }, includes: ["Hỗ trợ trang phục, phụ kiện bé", "Tặng file gốc và ảnh chỉnh"], note: "Concept Autumn Story từ 999K" },
  { id: "birthday", name: "Sinh nhật, thôi nôi", price: "690K", photo: { name: "step/birthday", focus: "50% 25%" }, includes: ["Bối cảnh sinh nhật dựng sẵn", "Gồm file gốc và file chỉnh chất lượng cao"] },
  { id: "family", name: "Gia đình", price: "999K", photo: { name: "family/time-2", focus: "50% 19%" }, includes: ["Tặng trang điểm, làm tóc cho mẹ", "Hỗ trợ trang phục cả nhà", "Tặng file gốc, không phụ thu"] },
];

export type Concept = { id: string; group: ServiceId; name: string; text: string; paper: string; dark?: boolean; layout: "pinwheel" | "arch" | "trio"; photos: Shot[] };

const shots = (base: string, alt: string, focus: (string | undefined)[]): Shot[] => focus.map((f, i) => ({ name: `${base}-${i + 1}` as PhotoName, alt: `${alt}, ảnh ${i + 1}`, focus: f }));

/** paper: màu phông giấy lấy theo phông thật trong ảnh. dark: phông tối, chữ trên phông chuyển sang màu kem. */
export const concepts: Concept[] = [
  { id: "little-sheep", group: "newborn", name: "Little Sheep", text: "Cừu con ngủ giữa những cây nấm len.", paper: "#dcc09a", layout: "pinwheel", photos: shots("newborn/sheep", "Bé sơ sinh mặc đồ cừu trắng", ["50% 20%", "50% 45%", "35% 50%", "45% 50%"]) },
  { id: "phi-hanh-gia", group: "newborn", name: "Phi hành gia nhí", text: "Một chuyến bay êm giữa các hành tinh bằng nỉ.", paper: "#35727c", dark: true, layout: "pinwheel", photos: shots("newborn/astro", "Bé sơ sinh đội mũ gấu trắng bên tên lửa đồ chơi", ["50% 60%", "60% 50%", "50% 50%", "50% 50%"]) },
  { id: "nhat-ki", group: "newborn", name: "Nhật kí của con", text: "Trắng, kem và ánh sáng cửa sổ. Không gì khác ngoài con.", paper: "#e8e0cf", layout: "pinwheel", photos: shots("newborn/diary", "Bé sơ sinh mặc đồ len trắng", ["50% 30%", "40% 50%", "50% 50%", "50% 40%"]) },
  { id: "giang-sinh-dau-tien", group: "newborn", name: "Giáng sinh đầu tiên của con", text: "Mũ len đỏ, chăn rêu và một chú lùn gác giấc ngủ.", paper: "#6d1c1e", dark: true, layout: "pinwheel", photos: shots("newborn/xmas", "Bé sơ sinh đội mũ len đỏ xanh", ["50% 40%", "50% 45%", "42% 50%", "50% 45%"]) },

  { id: "xuan-hoa", group: "baby", name: "Xuân hoa ngọc ánh", text: "Phông xanh ngọc, cành lựu đỏ, dáng ngồi như tranh.", paper: "#3d7558", dark: true, layout: "arch", photos: shots("baby/xuan", "Bé gái mặc yếm đỏ trên phông xanh", ["50% 40%", "45% 25%", "50% 70%", "60% 65%"]) },
  { id: "tet-dinh-mui", group: "baby", name: "Tết Đinh Mùi", text: "Đầu lân, đèn lồng và cánh cửa gỗ ngày đầu năm.", paper: "#a63e29", dark: true, layout: "pinwheel", photos: shots("baby/tet", "Bé gái mặc đồ Tết bên đầu lân đỏ", ["55% 25%", "50% 60%", "45% 60%", "50% 45%"]) },
  { id: "little-bear", group: "baby", name: "Little Bear's First Christmas", text: "Gấu nâu, đèn dầu, cây thông vừa thắp.", paper: "#5e463d", dark: true, layout: "arch", photos: shots("baby/bear", "Bé đội mũ gấu nâu bên cây thông", ["50% 20%", "55% 45%", "60% 40%", "50% 50%"]) },
  { id: "little-bunny", group: "baby", name: "A Little Christmas Bunny", text: "Thỏ trắng lạc vào phòng quà.", paper: "#2c3d33", dark: true, layout: "arch", photos: shots("baby/bunny", "Bé mặc đồ thỏ trắng trước cây thông", ["50% 35%", "55% 60%", "50% 60%", "45% 50%"]) },
  { id: "autumn", group: "baby", name: "Autumn Story", text: "Khăn dạ, lá khô và nắng xiên cuối ngày.", paper: "#b3a593", layout: "arch", photos: shots("baby/autumn", "Bé gái quàng khăn kẻ giữa lá thu", ["50% 30%", "55% 20%", "50% 35%", "50% 45%"]) },

  { id: "tiem-banh-quy", group: "birthday", name: "Tiệm bánh quy", text: "Bánh vòng, bánh kem và gấu vàng đứng quầy.", paper: "#edd9ae", layout: "arch", photos: shots("birthday/cookies", "Bé gái mặc váy kem trong tiệm bánh", ["50% 25%", "50% 60%", "50% 35%", "60% 45%"]) },
  { id: "hoang-tu-be", group: "birthday", name: "Hoàng tử bé", text: "Vương miện giấy, bánh len và đàn gấu làm quần thần.", paper: "#c9a87e", layout: "pinwheel", photos: [
    { name: "birthday/prince-3", alt: "Bé trai đội vương miện đang bò", focus: "50% 60%" },
    { name: "birthday/prince-2", alt: "Bé trai đội vương miện ngồi bên bánh sinh nhật", focus: "45% 75%" },
    { name: "birthday/prince-1", alt: "Bé trai bên gấu bông và cây nến len", focus: "35% 40%" },
    { name: "birthday/prince-4", alt: "Bé trai đứng bên bánh sinh nhật nhiều tầng", focus: "50% 45%" },
  ] },
  { id: "happy-birthday", group: "birthday", name: "Happy Birthday", text: "Chữ nỉ sắc màu, bánh ba tầng và gấu bông đủ cỡ.", paper: "#dccbb4", layout: "arch", photos: shots("birthday/happy", "Bé đội vương miện trắng trong tiệc sinh nhật", ["50% 25%", "60% 25%", "50% 40%", "60% 40%"]) },
  { id: "happy-vacation", group: "birthday", name: "Happy Vacation", text: "Xe cổ màu kem đậu giữa vườn hoa vàng.", paper: "#eadf9f", layout: "trio", photos: shots("birthday/vacation", "Bé trai mặc đồ trắng bên xe cổ và hoa vàng", ["55% 30%", "60% 45%", "60% 30%"]) },

  { id: "phuc-xuan", group: "family", name: "Phúc xuân mãn đường", text: "Áo dài xanh ngọc, hồng phấn trên phông trời.", paper: "#56779a", dark: true, layout: "pinwheel", photos: shots("family/phuc", "Gia đình mặc áo dài trên phông xanh", ["50% 15%", "50% 25%", "50% 30%", "50% 20%"]) },
  { id: "gia-hoa", group: "family", name: "Gia hoà vạn phúc", text: "Ba thế hệ trong sắc trắng ngà, cành mơ phía sau.", paper: "#a8976f", layout: "pinwheel", photos: shots("family/gia", "Gia đình ba thế hệ mặc áo dài trắng ngà", ["50% 12%", "50% 15%", "50% 35%", "50% 20%"]) },
  { id: "nhu-y", group: "family", name: "Như ý cát tường", text: "Hồng sen, ghế gỗ và câu chuyện đầu năm.", paper: "#a8707f", dark: true, layout: "trio", photos: shots("family/nhu", "Gia đình mặc áo dài trên phông hồng", ["50% 20%", "50% 25%", "55% 35%"]) },
  { id: "special-christmas", group: "family", name: "A Special Christmas", text: "Len kem, mũ đỏ và chùm bóng bay.", paper: "#c3b7ab", layout: "arch", photos: shots("family/special", "Gia đình mặc len kem bên bóng bay đỏ", ["55% 40%", "50% 45%", "50% 30%", "50% 40%"]) },
  { id: "time-for-christmas", group: "family", name: "It's time for Christmas", text: "Rèm trắng, cây thông thật cao, quà chất dưới gốc.", paper: "#dcdcd6", layout: "arch", photos: shots("family/time", "Gia đình mặc len trắng bên cây thông", ["55% 40%", "50% 25%", "50% 45%", "50% 45%"]) },
];

/** Vì sao chọn Bonny: chỉ ghi điều có trong hồ sơ và poster của studio. */
export const reasons = [
  { icon: "scene", title: "Bối cảnh thật, dựng sẵn", text: "Nấm len, bánh quy, đầu lân, cây thông đều là đồ thật, bày theo concept ba mẹ chọn từ trước." },
  { icon: "outfit", title: "Có sẵn trang phục, phụ kiện", text: "Mũ, đồ len, vương miện theo từng concept. Chụp gia đình được hỗ trợ trang phục cho mọi thành viên." },
  { icon: "makeup", title: "Mẹ được trang điểm, làm tóc", text: "Tặng kèm khi chụp ảnh gia đình, để mẹ cũng đẹp trong ảnh của con." },
  { icon: "file", title: "Tặng file gốc", text: "Ba mẹ nhận file gốc cùng ảnh chỉnh chất lượng cao, không phụ thu." },
  { icon: "tag", title: "Giá dễ chọn", text: "Chụp bé từ 690K, sơ sinh trọn gói và gia đình từ 999K. Giá ghi rõ theo từng loại buổi chụp." },
  { icon: "pin", title: "Hai cơ sở", text: "Hoàng Mai cho ba mẹ ở Hà Nội, Uông Bí cho ba mẹ ở Quảng Ninh." },
] as const;

/** Câu hỏi thường gặp. photo: ảnh hiện trong khung mây khi mở câu đó. */
export const faqs: { q: string; a: string; photo: Shot }[] = [
  { q: "Bé sơ sinh nên chụp lúc mấy ngày tuổi?", a: "Thường đẹp nhất là trong khoảng hai tuần đầu, khi con còn ngủ nhiều và dễ cuộn tròn. Con lớn hơn vẫn chụp được, chỉ khác dáng và concept. Ba mẹ nên nhắn studio từ trước ngày dự sinh để giữ lịch.", photo: { name: "newborn/diary-4", alt: "", focus: "50% 35%" } },
  { q: "Một buổi chụp giá bao nhiêu?", a: "Sơ sinh trọn gói từ 999K, baby theo concept từ 690K, sinh nhật từ 690K, gia đình từ 999K. Giá thay đổi theo concept và số người chụp, studio báo cụ thể khi ba mẹ chọn xong.", photo: { name: "birthday/cookies-1", alt: "", focus: "50% 35%" } },
  { q: "Ba mẹ cần chuẩn bị gì cho con?", a: "Trang phục và phụ kiện theo concept studio có sẵn. Ba mẹ mang theo bỉm, sữa, khăn và một món đồ con quen hơi để con yên tâm hơn.", photo: { name: "newborn/diary-1", alt: "", focus: "50% 25%" } },
  { q: "Con quấy hoặc buồn ngủ giữa buổi thì sao?", a: "Chuyện rất thường. Con cần bú, thay bỉm hay nghỉ một lát, ba mẹ cứ nói với ekip. Cho con ăn no và ngủ đủ trước giờ chụp cũng giúp con vui hơn nhiều.", photo: { name: "newborn/sheep-1", alt: "", focus: "50% 45%" } },
  { q: "Có được chọn concept trước không?", a: "Có. Ba mẹ xem ở phần Concept, bấm chọn cái mình thích, tên concept sẽ tự điền vào phiếu đặt lịch. Chưa quyết được thì chọn vài cái rồi nhờ studio gợi ý.", photo: { name: "baby/bunny-3", alt: "", focus: "50% 55%" } },
  { q: "Ba mẹ có nhận được file gốc không?", a: "Có. Studio tặng file gốc cùng ảnh đã chỉnh chất lượng cao, không phụ thu.", photo: { name: "baby/autumn-1", alt: "", focus: "50% 35%" } },
  { q: "Đặt lịch bằng cách nào?", a: "Gọi hoặc nhắn Zalo số 0963 679 969, hoặc điền phiếu đặt lịch ngay bên dưới: chọn loại buổi chụp, cơ sở, ngày mong muốn và tuổi của bé.", photo: { name: "step/baby", alt: "", focus: "52% 45%" } },
];

/** Các bước của một buổi chụp. */
export const process = [
  { title: "Nhắn cho studio", text: "Gọi, nhắn Zalo hoặc điền phiếu đặt lịch, cho biết tuổi của bé và cơ sở gần nhà." },
  { title: "Chốt concept, giữ lịch", text: "Ba mẹ chọn concept và ngày chụp. Studio báo giá theo lựa chọn đó." },
  { title: "Tới studio, thay đồ", text: "Bối cảnh đã bày sẵn, trang phục đã chuẩn bị. Con có thời gian làm quen với chỗ mới." },
  { title: "Chụp theo nhịp của con", text: "Con đói thì bú, buồn ngủ thì nghỉ. Ba mẹ luôn ở ngay bên cạnh." },
  { title: "Nhận ảnh", text: "Ba mẹ nhận file gốc và ảnh đã chỉnh chất lượng cao để in hoặc lưu giữ." },
] as const;
