import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function Hero() {
  return <section className="creto-editorial-hero bg-[#030B1C] px-6 pb-16 pt-32 text-white sm:pb-24 sm:pt-40 lg:px-8">
    <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#8BD8FF]">Independent digital studio</p>
        <h1 className="mt-6 max-w-3xl text-[clamp(2.7rem,6vw,5.6rem)] font-semibold leading-[1.04] tracking-[-.055em]">Websites, apps and software <span className="text-[#8BD8FF]">for your business.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-[#B7CAE4] sm:text-lg">We help businesses plan, design and build useful digital products. From your first website to an integrated software solution, we work with you to define the right scope.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#0759D6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0878E8]">Discuss your project <ArrowRight size={17}/></Link>
          <Link href="/projects" className="inline-flex min-h-12 items-center gap-3 rounded-lg border border-[#375573] px-6 py-3 text-sm font-semibold text-white hover:border-[#8BD8FF]">View our work <ArrowUpRight size={17}/></Link>
        </div>
        <p className="mt-8 border-t border-white/15 pt-5 text-sm text-[#B7CAE4]">Your vision, our innovation.</p>
      </div>
      <figure className="overflow-hidden rounded-xl bg-[#FCFAF6] text-[#17243A]" data-creto-editorial-feature>
        <div className="flex items-center justify-between gap-4 border-b border-[#E5DED3] px-5 py-4 text-xs font-medium"><span>Featured website</span><span className="text-[#0759D6]">Community & wellness</span></div>
        <div className="relative aspect-[16/11] bg-[#E9E5DE]">
          <Image unoptimized priority src="/CretoStudio.png" alt="Zero Point Meditation Center project preview" fill sizes="(max-width: 1023px) 90vw, 42vw" quality={78} className="object-contain" />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:p-6"><div><h2 className="text-xl font-semibold">Zero Point Meditation Center</h2><p className="mt-1 text-sm text-[#526278]">Programmes, teachings and community information.</p></div><a href="https://www.zeropointmeditationcenter.org/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0759D6]">Visit website <ArrowUpRight size={16}/></a></figcaption>
      </figure>
    </div>
  </section>;
}
