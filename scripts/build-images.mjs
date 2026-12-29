/**
 * Dựng ảnh: photos-data/ (ảnh gốc) → public/images/*.avif và src/data/image-sizes.json.
 * Mỗi mục: [số đầu tên file, vùng cắt [x, y, rộng, cao] theo % (null = trọn ảnh), vá [x, y, rộng, cao, lấy từ x, lấy từ y] theo %].
 * Ảnh gốc có logo in sẵn ở góc; vùng cắt bỏ logo khi không phạm vào đầu bé, còn lại thì vá bằng mảng phông gần đó.
 * Chạy: npm run images            (tất cả)
 *       npm run images -- baby/   (chỉ các ảnh có tên bắt đầu như vậy)
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "photos-data/Tư liệu";
const OUT = "public/images";
const SIZES = "src/data/image-sizes.json";
const WIDTHS = [240, 480, 640, 828, 1080, 1440, 1920]; // khớp imageSizes + deviceSizes trong next.config.ts và image-loader.ts
// 48: mức thấp nhất mà so cạnh ảnh gốc ở cỡ thật vẫn không thấy khác da và tóc bé
const AVIF = { quality: 48, effort: 4 };

const jobs = {
  "hero/sheep": ["93", null, [1, 74, 22, 25, 1, 49]],
  "book/yawn": ["95", [0, 12, 100, 80]],

  // Tường bài đăng Facebook: giữ nguyên poster, chỉ cần cỡ nhỏ
  "wall/tet": ["8", null],
  "wall/cookies": ["224", null],
  "wall/phuc-xuan": ["38", null],
  "wall/astro": ["212", null],
  "wall/autumn": ["157", null],
  "wall/sheep": ["94", null],
  "wall/special": ["89", null],
  "wall/polaroid": ["68", null],
  "wall/smiles": ["179", null],
  "wall/van-phuc": ["26", null],
  "wall/xuan-hoa": ["11", null],
  "wall/vacation": ["176", null],
  "wall/cuddly": ["100", null],
  "wall/one": ["172", null],
  "wall/time": ["67", null],
  "wall/birdy": ["193", null],
  "wall/scallop": ["173", null],
  "wall/loading": ["45", null],
  "wall/trung-thu": ["217", null],
  "wall/sweet": ["135", null],

  // Về chúng tôi
  "about/sister": ["192", null],
  "about/bears": ["198", [0, 38, 100, 42]],
  "about/gift": ["196", [0, 13, 100, 87]],

  // Mùa Tết
  "season/lan": ["5", [0, 15, 100, 85]],
  "season/be": ["7", [0, 12, 100, 88]],
  "season/xuan": ["17", [0, 14, 100, 78]],
  "season/nha": ["34", [0, 20, 100, 80]],

  // Bốn buổi chụp
  "step/newborn": ["201", [0, 14, 100, 86]],
  "step/newborn-2": ["206", [0, 18, 100, 82]],
  "step/baby": ["101", [0, 14, 100, 86]],
  "step/baby-2": ["153", null],
  "step/birthday": ["221", [0, 0, 100, 88]],
  "step/birthday-2": ["166", [17, 0, 83, 100]],
  "step/family": ["33", null, [2, 1, 30, 14, 68, 1]],
  "step/family-2": ["79", [0, 12, 100, 88]],
  "care/hands": ["209", [0, 12, 100, 88]],

  // Concept sơ sinh
  "newborn/sheep-1": ["95", [0, 13.5, 100, 86.5]],
  "newborn/sheep-2": ["97", [0, 16, 100, 84]],
  "newborn/sheep-3": ["98", null, [79, 2, 20, 23, 79, 26]],
  "newborn/sheep-4": ["92", null, [1, 74, 20, 25, 1, 50]],
  "newborn/astro-1": ["215", [0, 11, 100, 89]],
  "newborn/astro-2": ["213", [0, 14, 100, 86]],
  "newborn/astro-3": ["214", null, [1, 1, 17, 20, 1, 22]],
  "newborn/astro-4": ["194", [0, 10, 100, 90]],
  "newborn/diary-1": ["202", [0, 13, 100, 87]],
  "newborn/diary-2": ["192", null],
  "newborn/diary-3": ["206", [0, 18, 100, 82]],
  "newborn/diary-4": ["210", [0, 14, 100, 86]],
  "newborn/xmas-1": ["126", null],
  "newborn/xmas-2": ["123", [0, 13, 100, 87]],
  "newborn/xmas-3": ["125", null],
  "newborn/xmas-4": ["122", [0, 13, 100, 87]],

  // Concept baby
  "baby/bear-1": ["106", null, [2, 2, 32, 12, 2, 15]],
  "baby/bear-2": ["103", [0, 13, 100, 87]],
  "baby/bear-3": ["108", [0, 13, 100, 87]],
  "baby/bear-4": ["107", [0, 13, 100, 87]],
  "baby/bunny-1": ["159", [0, 10, 100, 90]],
  "baby/bunny-2": ["161", [0, 14, 100, 86]],
  "baby/bunny-3": ["130", [0, 14, 100, 86]],
  "baby/bunny-4": ["158", [0, 13, 100, 87]],
  "baby/autumn-1": ["153", null],
  "baby/autumn-2": ["147", [0, 12, 100, 88]],
  "baby/autumn-3": ["150", [0, 12, 100, 88]],
  "baby/autumn-4": ["148", [0, 12, 100, 88]],
  "baby/tet-1": ["7", [0, 12, 100, 88]],
  "baby/tet-2": ["3", [0, 14, 100, 86]],
  "baby/tet-3": ["5", [0, 15, 100, 85]],
  "baby/tet-4": ["9", [0, 13, 100, 87]],
  "baby/xuan-1": ["17", [0, 14, 100, 78]],
  "baby/xuan-2": ["16", [0, 13, 100, 87]],
  "baby/xuan-3": ["13", [0, 14, 100, 86]],
  "baby/xuan-4": ["14", [0, 13, 100, 87]],

  // Concept sinh nhật
  "birthday/cookies-1": ["221", [0, 0, 100, 88]],
  "birthday/cookies-2": ["222", [0, 12, 100, 88]],
  "birthday/cookies-3": ["223", [0, 12, 100, 88]],
  "birthday/cookies-4": ["220", [0, 12, 100, 88]],
  "birthday/prince-1": ["166", [17, 0, 83, 100]],
  "birthday/prince-2": ["171", [0, 13, 100, 87]],
  "birthday/prince-3": ["170", [0, 13, 100, 87]],
  "birthday/prince-4": ["169", [0, 13, 100, 87]],
  "birthday/happy-1": ["116", [0, 13, 100, 87]],
  "birthday/happy-2": ["187", [0, 13, 100, 87]],
  "birthday/happy-3": ["117", [0, 13, 100, 87]],
  "birthday/happy-4": ["113", [0, 13, 100, 87]],
  "birthday/vacation-1": ["175", [0, 13, 100, 87]],
  "birthday/vacation-2": ["174", [0, 13, 100, 87]],
  "birthday/vacation-3": ["178", [0, 13, 100, 87]],

  // Concept gia đình
  "family/phuc-1": ["39", [0, 13, 100, 87]],
  "family/phuc-2": ["34", [0, 20, 100, 80]],
  "family/phuc-3": ["40", null],
  "family/phuc-4": ["36", [0, 20, 100, 80]],
  "family/gia-1": ["33", null, [2, 1, 30, 14, 68, 1]],
  "family/gia-2": ["28", [0, 5, 100, 95], [2, 1, 30, 14, 68, 1]],
  "family/gia-3": ["27", null],
  "family/gia-4": ["30", [0, 13, 100, 87]],
  "family/nhu-1": ["23", [0, 14, 100, 86]],
  "family/nhu-2": ["21", null],
  "family/nhu-3": ["22", null],
  "family/special-1": ["73", [0, 13.5, 100, 86.5]],
  "family/special-2": ["77", [0, 13, 100, 87]],
  "family/special-3": ["79", [0, 12, 100, 88]],
  "family/special-4": ["75", null],
  "family/time-1": ["66", [0, 13, 100, 87]],
  "family/time-2": ["59", [0, 13, 100, 87]],
  "family/time-3": ["65", [0, 13, 100, 87]],
  "family/time-4": ["63", [0, 13, 100, 87]],
};

const pool = readdirSync(SRC);
const only = process.argv.slice(2);
const sizes = only.length && existsSync(SIZES) ? JSON.parse(readFileSync(SIZES, "utf8")) : {};
const queue = Object.entries(jobs).filter(([name]) => !only.length || only.some((p) => name.startsWith(p)));

/** Phủ một vùng bằng mảng phông gần đó, viền mờ dần để không thấy mối nối. */
async function patch(file, [x, y, bw, bh, fromX, fromY]) {
  const { width: w, height: h } = await sharp(file).metadata();
  const px = (v, of) => Math.round((v * of) / 100);
  const box = { width: px(bw, w), height: px(bh, h) };
  const mask = Buffer.from(`<svg width="${box.width}" height="${box.height}"><defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter></defs><rect x="36" y="36" width="${box.width - 72}" height="${box.height - 72}" rx="24" fill="#fff" filter="url(#b)"/></svg>`);
  const piece = await sharp(file).extract({ left: px(fromX, w), top: px(fromY, h), ...box }).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  return sharp(file).composite([{ input: piece, left: px(x, w), top: px(y, h) }]).jpeg({ quality: 95 }).toBuffer();
}

async function worker() {
  for (let job; (job = queue.shift()); ) {
    const [name, [id, crop, fix]] = job;
    const found = pool.find((f) => f.startsWith(`${id}_`));
    if (!found) throw new Error(`Không thấy ảnh gốc ${id} cho ${name}`);
    const file = path.join(SRC, found);
    const input = fix ? await patch(file, fix) : file;
    const { width: w, height: h } = await sharp(input).metadata();
    const [x, y, cw, ch] = crop ?? [0, 0, 100, 100];
    const left = Math.round((w * x) / 100), top = Math.round((h * y) / 100);
    const width = Math.min(w - left, Math.round((w * cw) / 100)), height = Math.min(h - top, Math.round((h * ch) / 100));
    // Ảnh dọc không bao giờ hiện rộng quá 1440 điểm ảnh thật; poster trên tường chỉ cần cỡ nhỏ
    const max = Math.min(width, name.startsWith("wall/") ? 640 : height > width ? 1440 : 1920);
    mkdirSync(path.dirname(path.join(OUT, name)), { recursive: true });
    await Promise.all(
      WIDTHS.filter((_, i) => i === 0 || WIDTHS[i - 1] < max).map((size) =>
        sharp(input).extract({ left, top, width, height }).resize({ width: Math.min(size, max) }).avif(AVIF).toFile(path.join(OUT, `${name}-${size}.avif`)),
      ),
    );
    sizes[name] = [max, Math.round((height * max) / width)];
  }
}
await Promise.all(Array.from({ length: 3 }, worker));
writeFileSync(SIZES, JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()), null, 2) + "\n");

if (!only.length || only.includes("paper")) {
  // Vân giấy: hạt nhiễu rất nhẹ, chỉ có kênh trong suốt nên phủ lên màu nền nào cũng được
  const n = 140;
  const px = Buffer.alloc(n * n * 4);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n * n; i++) px.set([96, 72, 40, Math.round(rnd() * 26)], i * 4);
  await sharp(px, { raw: { width: n, height: n, channels: 4 } }).webp({ quality: 60, alphaQuality: 60 }).toFile("public/paper.webp");
}
if (!only.length) {
  // Logo trắng nền trong: chỉ dùng kênh alpha làm mặt nạ nên đổi màu được bằng CSS
  const logo = readdirSync(".").find((f) => f.endsWith("-Photoroom.png"));
  await sharp(logo).trim().resize({ width: 900 }).webp({ quality: 1, alphaQuality: 50, effort: 6 }).toFile("public/logo.webp");
  await sharp(path.join(SRC, pool.find((f) => f.startsWith("93_")))).resize(1200, 630, { position: "centre" }).jpeg({ quality: 82 }).toFile(path.join(OUT, "og.jpg"));
  for (const f of ["favicon.ico", "favicon.svg", "favicon-32x32.png", "icon-192.png", "icon-512.png", "apple-touch-icon.png"]) copyFileSync(`favicon-bonny-studio/${f}`, `public/${f}`);
}
// Dọn ảnh của lần dựng trước không còn dùng (đổi cỡ, đổi tên)
if (!only.length) {
  const keep = new Set(Object.entries(sizes).flatMap(([name, [max]]) => WIDTHS.filter((_, i) => i === 0 || WIDTHS[i - 1] < max).map((w) => `${name}-${w}.avif`)));
  for (const f of readdirSync(OUT, { recursive: true })) if (f.endsWith(".avif") && !keep.has(f.replaceAll("\\", "/"))) rmSync(path.join(OUT, f));
}
console.log("Xong", Object.keys(sizes).length, "ảnh");
