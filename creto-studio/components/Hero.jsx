import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function Hero() {
 return <section className="creto-editorial-hero creto-fluid-hero px-5 pb-16 pt-28 text-[#102744] sm:px-8 sm:pt-36">
  <div className="mx-auto max-w-7xl">
   <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CFDCE9] pb-4 text-xs font-semibold uppercase tracking-[.18em]"><span className="text-[#0759D6]">Independent digital studio · Nepal</span><span className="text-[#405673]">Design / Engineering / Growth</span></div>
   <h1 className="mt-8 text-[clamp(2.8rem,8.5vw,8rem)] font-bold leading-[.94] tracking-[-.065em]">Websites, apps<br className="hidden sm:block"/> and software <span className="block text-[#0759D6]">for your business.</span></h1>
   <div className="mt-10 grid items-end gap-6 lg:grid-cols-[1fr_1fr]">
    <p className="max-w-xl text-base leading-8 text-[#405673] sm:text-lg">Based in Nepal, we help local and international businesses plan, design and build responsive websites, e-commerce stores, mobile apps and custom software. We work with you to define the right scope.</p>
    <div className="flex flex-wrap gap-3 lg:justify-end"><Link href="/contact" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#0759D6] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0878E8]">Discuss your project <ArrowRight size={17}/></Link><Link href="/packages#project-estimator" className="inline-flex min-h-12 items-center gap-3 rounded-full border border-[#BBD8ED] bg-white/75 px-6 py-3 text-sm font-semibold text-[#0759D6]">Estimate project cost <ArrowUpRight size={17}/></Link></div>
   </div>
   <div className="mt-12 grid gap-4 lg:grid-cols-[.28fr_1fr]">
    <div className="flex flex-col justify-between border-t border-[#CFDCE9] pt-5"><div><p className="text-xs font-semibold uppercase tracking-widest text-[#0759D6]">Selected work / 01</p><h2 className="mt-4 text-2xl font-bold">Zero Point Meditation Center</h2><p className="mt-3 text-sm leading-7 text-[#405673]">Programmes, teachings and community information.</p></div><Link href="/projects" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6] hover:underline">View our work <ArrowUpRight size={16}/></Link></div>
    <figure className="group overflow-hidden rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6]"><div className="flex flex-wrap justify-between gap-2 border-b border-[#E5DED3] px-5 py-3 text-xs font-medium"><span>Featured website</span><span className="text-[#0759D6]">Community &amp; wellness</span></div><div className="relative aspect-[1901/882] overflow-hidden"><Image preload src="/CretoStudio.png" alt="Zero Point Meditation Center project preview" fill sizes="(max-width: 1023px) 95vw, 75vw" quality={78} className="object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025]"/></div><figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm"><span className="text-[#405673]">Your vision, our innovation.</span><a href="https://www.zeropointmeditationcenter.org/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-[#0759D6]">Visit website <ArrowUpRight size={16}/></a></figcaption></figure>
   </div>
  </div>
 </section>;
}
