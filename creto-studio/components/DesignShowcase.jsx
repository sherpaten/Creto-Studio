"use client";
import Image from "next/image";

import { motion, useReducedMotion } from "framer-motion";
import { usePointerDepth } from "./usePointerMotion";
import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";

const designs = [
  {
    name: "Ohana Cafe",
    category: "Restaurant · Hospitality",
    description: "A warm, editorial restaurant experience with premium food imagery, clear menu discovery and reservation-focused calls to action.",
    url: "https://ohanacafe-adavqb8h.manus.space",
    image: "/design-concepts/ohana-cafe.webp",
  },
  {
    name: "West Coast Contractors",
    category: "Construction · Home services",
    description: "A confident service-business layout built around trust, clear service information, credibility signals and quote enquiries.",
    url: "https://westcoastroof-f2ybqgfv.manus.space",
    image: "/design-concepts/west-coast-contractors.webp",
  },
  {
    name: "Chef's Choice",
    category: "Business website",
    description: "A tailored website concept designed around the identity and needs of an established real-world business.",
    url: "https://chefschoice-dc8k2ikd.manus.space",
    image: "/design-concepts/chefs-choice.webp",
  },
];

function DepthArticle({ children, index, ...props }) {
  const depth = usePointerDepth(2.5);
  const reduced = useReducedMotion();
  return (
    <motion.article
      {...props}
      data-creto-motion="card"
      style={depth.style}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : index * 0.08 }}
      onPointerMove={depth.move}
      onPointerLeave={depth.reset}
      onPointerCancel={depth.reset}
    >{children}</motion.article>
  );
}

export default function DesignShowcase() {
  return (
    <section id="design-showcase" className="relative overflow-hidden bg-[#06152D] py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-[#0759D6]/15 blur-[110px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[25rem] w-[25rem] rounded-full bg-[#20B9FF]/10 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 max-w-3xl sm:mb-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-[#75C8FF]">Design showcase · Portfolio concepts</p>
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Explore a direction. Make it your own.</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100/70 sm:text-lg">
            These independent website design concepts show how a digital presence could look for businesses in different industries. Use one as inspiration or a starting point: Creto Studio can adapt the visual direction, branding, content and features around your business and goals.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          {designs.map((design, index) => (
            <DepthArticle
              key={design.name}
              index={index}
              className="creto-premium-card group overflow-hidden rounded-3xl border border-white/10 bg-[#0B1D38] shadow-[0_24px_70px_rgba(0,0,0,.22)] transition-colors duration-300 hover:border-[#20B9FF]/40"
            >
              <a href={design.url} target="_blank" rel="noreferrer" aria-label={`Open the ${design.name} website design concept preview`} className="block">
                <div className="creto-concept-mockup"><div className="creto-browser-bar"><span className="creto-browser-dots"><i/><i/><i/></span><span>CONCEPT / 0{index+1}</span><span>↗</span></div><div className="relative aspect-[1.55/1] overflow-hidden rounded-b-xl bg-[#102744]">
                  <Image fill sizes="(max-width: 768px) 100vw, 50vw" quality={75} 
                    src={design.image}
                    alt={`${design.name} website design concept preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06152D]/55 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#06152D]/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.12em] text-white backdrop-blur">
                    <Monitor size={12} /> Design concept
                  </span>
                  <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition group-hover:bg-[#0878E8]">
                    <ArrowUpRight size={18} />
                  </span>
                </div></div>
                <div className="p-6 sm:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#75C8FF]">{design.category}</p>
                  <h3 className="mt-3 text-xl font-bold text-white">{design.name}</h3>
                  <p className="mt-3 min-h-[5.5rem] text-sm leading-7 text-blue-100/65">{design.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#75C8FF]">
                    Explore concept <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </div>
              </a>
            </DepthArticle>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs leading-6 text-blue-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>These are illustrative design concepts, not completed client projects or fixed templates. Each can be used as a starting point for a custom design.</p>
          <p className="inline-flex items-center gap-2"><Smartphone size={14} /> Designed to be explored across screen sizes</p>
        </div>
      </div>
    </section>
  );
}
