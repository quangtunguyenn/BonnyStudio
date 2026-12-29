import { CloudEdge } from "@/components/ui/CloudEdge";
import { Doodle, type DoodleName } from "@/components/ui/Doodle";
import { Logo } from "@/components/ui/Logo";
import { Rating } from "@/components/ui/Rating";
import { packages } from "@/data/content";
import { branches, site } from "@/data/site";

const toys: DoodleName[] = ["bunny", "star", "bear", "bow", "cookie", "heart", "butterfly"];
const explore = [
  ["#ve-bonny", "Về Bonny"],
  ["#concept", "Các concept"],
  ["#vi-sao", "Vì sao chọn Bonny"],
  ["#hoi-dap", "Ba mẹ hay hỏi"],
  ["#dat-lich", "Đặt lịch chụp"],
];
const head = "serif text-[1.5rem]";
const line = "inline-block py-1 decoration-1 underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="relative mt-[clamp(2.75rem,6.5vw,6.5rem)] bg-forest text-cream">
      <CloudEdge color="var(--color-forest)" />
      <div className="gutter flex justify-between gap-2 overflow-clip pt-8 text-cream/60 wide:pt-14" aria-hidden="true">
        {toys.map((t, i) => (
          <Doodle key={t} name={t} className={`w-[clamp(2rem,6vw,5.5rem)] ${i % 2 ? "mt-3 wide:mt-8" : ""}`} />
        ))}
      </div>
      <div className="gutter grid grid-cols-2 gap-x-5 gap-y-12 pt-12 pb-12 sm:gap-x-10 wide:grid-cols-[1.35fr_0.9fr_1fr_1.35fr] wide:gap-x-14 wide:pt-16 wide:pb-16">
        <div className="col-span-2 grid content-start justify-items-start gap-5 wide:col-span-1">
          <Logo className="w-44 wide:w-52" />
          <p className="max-w-[22rem]">Chụp ảnh sơ sinh, baby, sinh nhật và gia đình tại Hà Nội và Uông Bí.</p>
          <Rating />
        </div>
        <nav aria-label="Khám phá">
          <h2 className={head}>Khám phá</h2>
          <ul className="mt-3">
            {explore.map(([href, label]) => (
              <li key={href}><a href={href} className={line}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={head}>Gói chụp</h2>
          <ul className="mt-3">
            {packages.map((p) => (
              <li key={p.id}><a href="#bang-gia" className={line}>
                  {p.name}<span className="hidden wide:inline">,</span> <span className="block text-cream/80 wide:inline wide:text-cream">từ {p.price}</span>
                </a></li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 wide:col-span-1">
          <h2 className={head}>Liên hệ</h2>
          <a href={`tel:${site.phone}`} className="serif mt-2 inline-block text-head whitespace-nowrap">{site.phoneDisplay}</a>
          <ul className="flex flex-wrap gap-x-6">
            <li><a href={site.zalo} target="_blank" rel="noreferrer" className={line}>Zalo</a></li>
            <li><a href={site.messenger} target="_blank" rel="noreferrer" className={line}>Messenger</a></li>
            <li><a href={site.facebook} target="_blank" rel="noreferrer" className={line}>Facebook</a></li>
          </ul>
          <div className="mt-4 grid gap-3">
            {branches.map((b) => (
              <p key={b.id}>
                <strong className="block font-semibold">Cơ sở {b.name}</strong>
                {b.address}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="gutter">
        <p className="border-t border-dashed border-cream/40 pt-6 pr-16 pb-8 text-sm text-cream/85">© 2026 Bonny Studio. Ảnh trong trang do studio thực hiện.</p>
      </div>
    </footer>
  );
}
