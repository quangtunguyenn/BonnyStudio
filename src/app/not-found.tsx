import Link from "next/link";

export default function NotFound() {
  return (
    <section className="gutter grid min-h-[80svh] content-center justify-items-start gap-6 bg-forest py-28 text-cream">
      <h1 className="serif text-title">Trang này đi ngủ mất rồi</h1>
      <p className="text-lead">Đường dẫn có thể đã đổi.</p>
      <Link href="/" className="btn btn-cream">Về trang chủ</Link>
    </section>
  );
}
