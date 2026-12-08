import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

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


export default function DesignShowcase() {
  return <section id="design-showcase" data-creto-design-concepts className="bg-transparent px-6 py-16 sm:py-24 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#0759D6]">Independent design concepts</p><h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#102744] sm:text-5xl">Design explorations.</h2><p className="mt-5 text-base leading-7 text-[#405673]">Independent design explorations by Creto Studio, created using Manus. These are demonstration concepts, not commissioned client projects, official business websites or endorsements.</p></div>
      <div className="grid gap-8 md:grid-cols-3">{designs.map(design=><article key={design.name} className="min-w-0 border-t border-[#CFDCE9] pt-4">
        <a href={design.url} target="_blank" rel="noreferrer" aria-label={`Open the independent ${design.name} design concept`} className="block">
          <div className="creto-concept-mockup relative aspect-[16/10] overflow-hidden rounded-md bg-[#FCFAF6]"><Image unoptimized src={design.image} alt={design.name+" independent design concept preview"} fill sizes="(max-width: 768px) 90vw, 33vw" quality={75} className="object-cover object-top"/></div>
          <p className="mt-4 text-xs font-semibold text-[#0759D6]">Independent concept · {design.category}</p><h3 className="mt-2 text-xl font-semibold text-[#102744]">{design.name}</h3><p className="mt-3 text-sm leading-7 text-[#405673]">{design.description}</p><span className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6]">Explore concept <ArrowUpRight size={16}/></span>
        </a>
      </article>)}</div>
    </div>
  </section>;
}
