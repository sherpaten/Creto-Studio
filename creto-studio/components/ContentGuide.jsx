import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contentGuides } from "@/lib/contentGuides";

export default function ContentGuide({ page }) {
  const guide = contentGuides[page];
  if (!guide) return null;
  const [title, intro, cards] = guide;
  return <section data-creto-guide={page} className="creto-editorial-guide bg-transparent border-t border-[#CFDCE9] px-6 py-16 sm:py-24">
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
      <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#0759D6]">Planning your project</p><h2 className="mt-4 text-3xl font-semibold leading-tight text-[#102744] sm:text-4xl">{title}</h2><p className="mt-5 text-base leading-8 text-[#405673]">{intro}</p></div>
      <div className="divide-y divide-[#CFDCE9] border-y border-[#CFDCE9]">{cards.map(([heading,description,href])=><article key={heading} className="creto-guide-card py-5"><h3 className="text-lg font-semibold text-[#102744]">{heading}</h3><p className="mt-2 text-sm leading-7 text-[#405673]">{description}</p>{href&&<Link href={href} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6]">Explore <span className="sr-only">{heading}</span><ArrowUpRight size={15} aria-hidden="true"/></Link>}</article>)}</div>
    </div>
  </section>;
}
