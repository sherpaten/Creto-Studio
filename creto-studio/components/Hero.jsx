import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function Hero() {
  return <section className="creto-editorial-hero creto-fluid-hero px-6 pb-16 pt-32 text-[#102744] sm:pb-24 sm:pt-40 lg:px-8">
    <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.12fr_.88fr] lg:gap-12 xl:gap-20">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#0759D6]">Independent digital studio · Nepal</p>
        <h1 className="mt-6 max-w-3xl text-[clamp(2.65rem,5.6vw,5.6rem)] font-bold leading-[.99] tracking-[-.06em] text-balance">Websites, apps and software <span className="text-[#0759D6]">for your business.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-[#405673] sm:text-lg">Based in Nepal, we help local and international businesses plan, design and build responsive websites, e-commerce stores, mobile apps and custom software. We work with you to define the right scope.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#0759D6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0878E8]">Discuss your project <ArrowRight size={17}/></Link>
          <Link href="/packages#project-estimator" className="inline-flex min-h-12 items-center gap-3 rounded-full border border-[#BBD8ED] bg-white/75 px-6 py-3 text-sm font-semibold text-[#0759D6] hover:border-[#0759D6]">Estimate project cost <ArrowUpRight size={17} aria-hidden="true"/></Link>
        </div>
        <Link href="/projects" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6] hover:underline">View our work <ArrowUpRight size={16} aria-hidden="true"/></Link>
        <p className="mt-8 border-t border-[#CFDCE9] pt-5 text-sm text-[#405673]">Your vision, our innovation.</p>
      </div>
      <figure className="group overflow-hidden rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] text-[#17243A]" data-creto-editorial-feature>
        <div className="flex items-center justify-between gap-4 border-b border-[#E5DED3] px-5 py-4 text-xs font-medium"><span>Featured website</span><span className="text-[#0759D6]">Community & wellness</span></div>
        <div className="relative overflow-hidden aspect-[1901/882] bg-[#FCFAF6]">
          <Image preload src="/CretoStudio.png" alt="Zero Point Meditation Center project preview" fill sizes="(max-width: 1023px) 90vw, 42vw" quality={78} className="object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025]" />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:p-6"><div><h2 className="text-xl font-semibold">Zero Point Meditation Center</h2><p className="mt-1 text-sm text-[#526278]">Programmes, teachings and community information.</p></div><a href="https://www.zeropointmeditationcenter.org/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0759D6]">Visit website <ArrowUpRight size={16}/></a></figcaption>
      </figure>
    </div>
  </section>;
}
