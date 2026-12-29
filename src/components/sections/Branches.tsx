import { Rating } from "@/components/ui/Rating";
import { branches } from "@/data/site";

export function Branches() {
  return (
    <section id="co-so" className="grain gutter room">
      <h2 data-split className="serif text-title">Hai cơ sở, chọn nơi gần nhà</h2>
      <div className="mt-10 grid gap-14 wide:mt-14 wide:grid-cols-2 wide:gap-8">
        {branches.map((b, i) => (
          <article key={b.id} data-rise={i * 0.12}>
            <div className="relative aspect-[4/3] overflow-hidden bg-wool wide:aspect-[16/10]">
              <iframe src={b.embed} title={`Bản đồ cơ sở ${b.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" />
            </div>
            <div className="mt-5 flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
              <div>
                <h3 className="serif text-head">{b.name}</h3>
                <p className="mt-1">{b.address}</p>
                <p className="text-soft">{b.note}</p>
                {b.id === "hanoi" && <Rating className="mt-3" />}
              </div>
              <a href={b.link} target="_blank" rel="noreferrer" className="link py-2 text-forest">{b.action}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
