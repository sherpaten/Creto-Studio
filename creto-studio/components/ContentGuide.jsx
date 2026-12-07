import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { contentGuides } from "@/lib/contentGuides";

export default function ContentGuide({ page }) {
  const guide = contentGuides[page];
  if (!guide) return null;
  const [title, intro, cards] = guide;
  return <section data-creto-guide={page} className="creto-guide relative overflow-hidden border-t border-white/10 px-6 py-16 sm:py-24">
    <div className="relative mx-auto max-w-7xl">
      <div className="mb-10 grid gap-6 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
        <div><p className="creto-eyebrow flex items-center gap-2"><Layers3 size={15} aria-hidden="true"/> CRETO / INSIGHTS</p><h2 className="creto-display mt-4 max-w-3xl text-3xl leading-tight text-white sm:text-5xl">{title}</h2></div>
        <p className="max-w-xl text-base leading-8 text-[#B7CAE4]">{intro}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([heading,description,href],index)=><article key={heading} className="creto-guide-card flex flex-col rounded-2xl border p-6">
        <span className="mb-7 text-3xl font-semibold tracking-tight text-[#75C8FF]">0{index+1}</span><h3 className="text-lg font-semibold text-white">{heading}</h3><p className="mt-3 flex-1 text-sm leading-7 text-[#B7CAE4]">{description}</p>{href&&<Link href={href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#8BD8FF]">Explore <span className="sr-only">{heading}</span><ArrowUpRight size={15} aria-hidden="true"/></Link>}
      </article>)}</div>
    </div>
  </section>;
}
