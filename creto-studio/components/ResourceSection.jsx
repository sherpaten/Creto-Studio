import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Building2, Utensils, ShoppingBag, GraduationCap, BriefcaseBusiness, Layers3 } from "lucide-react";
import { collections } from "@/lib/resources";

const industryIcons = [Utensils, ShoppingBag, GraduationCap, BriefcaseBusiness];

export default function ResourceSection({ collection, id }) {
  const data = collections[collection];
  const isCase = collection === "case-studies";
  return <section id={id} className="scroll-mt-28 bg-transparent px-6 py-14 text-[#102744] sm:py-20" aria-labelledby={id+"-heading"}>
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#0759D6]">{isCase?"Behind the work":"Solutions by sector"}</p><h2 id={id+"-heading"} className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{isCase?"Project case studies":"Industry solutions"}</h2><p className="mt-4 text-sm leading-7 text-[#405673]">{data.description}</p></div>
      </div>
      <div className={`mt-8 grid gap-5 sm:grid-cols-2 ${isCase?"lg:grid-cols-3":"lg:grid-cols-4"}`}>
        {data.items.map((item,index)=>{
          const Icon=isCase?Layers3:(industryIcons[index]||Building2);
          return <article key={item.slug} className="creto-compact-card flex min-w-0 flex-col rounded-2xl border border-[#CFDCE9] p-5">
            {isCase && item.image ? <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#E6F3FB]"><Image src={item.image} alt={item.title+" preview"} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px" quality={75} className="object-contain"/></div>:<div className={`flex items-center rounded-xl bg-[#E6F3FB] text-[#0759D6] ${isCase?"aspect-[16/10] justify-center":"h-12 w-12 justify-center"}`}><Icon size={isCase?36:24} aria-hidden="true"/>{isCase&&<span className="ml-3 text-sm font-semibold">Membership system</span>}</div>}
            <p className="mt-4 text-xs font-semibold text-[#0759D6]">{item.tag}</p><h3 className="mt-2 text-xl font-semibold">{item.title}</h3><p className="mb-5 mt-3 flex-1 text-sm leading-7 text-[#405673]">{item.description}</p>
            <Link href={"/resources/"+collection+"/"+item.slug} className="creto-read-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6]">{isCase?"Read case study":"Explore solution"}<span className="sr-only">: {item.title}</span><ArrowUpRight size={15} aria-hidden="true"/></Link>
          </article>
        })}
      </div>
    </div>
  </section>
}
