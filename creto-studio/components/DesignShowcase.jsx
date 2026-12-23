import Link from "next/link";
import FilterableGrid from "@/components/FilterableGrid";
import Image from "next/image";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { existsSync } from "node:fs";
import { join } from "node:path";

const manusDesigns = [
  {
    name: "Ohana Cafe",
    service: "Website Development",
    category: "Restaurant · Hospitality",
    description: "A warm, editorial restaurant experience with premium food imagery, clear menu discovery and reservation-focused calls to action.",
    url: "https://ohanacafe-adavqb8h.manus.space",
    image: "/design-concepts/ohana-cafe.webp",
  },
  {
    name: "West Coast Contractors",
    service: "Website Development",
    category: "Construction · Home services",
    description: "A confident service-business layout built around trust, clear service information, credibility signals and quote enquiries.",
    url: "https://westcoastroof-f2ybqgfv.manus.space",
    image: "/design-concepts/west-coast-contractors.webp",
  },
  {
    name: "Chef's Choice",
    service: "Website Development",
    category: "Business website",
    description: "A tailored website concept designed around the identity and needs of an established real-world business.",
    url: "https://chefschoice-dc8k2ikd.manus.space",
    image: "/design-concepts/chefs-choice.webp",
  },
];

const visualDesigns = [
  {
    "name": "Nexora",
    "service": "AI & Software Solutions",
    "category": "Workflow automation · Business software",
    "description": "An automation platform concept with workflow navigation, a business dashboard and an assistant interface.",
    "image": "/design-concepts/nexora.webp"
  },
  {
    "name": "Lunara",
    "service": "E-Commerce Development",
    "category": "Skincare · Online retail",
    "description": "A skincare storefront concept with product photography, collection navigation and a curated product catalogue.",
    "image": "/design-concepts/lunara.webp"
  },
  {
    "name": "Design Systems Studio",
    "service": "UI/UX Design",
    "category": "Product design · Design systems",
    "description": "A product workspace concept combining research, interface prototyping and a reusable component library.",
    "image": "/design-concepts/design-systems-studio.webp"
  },
  {
    "name": "GrowthSignal",
    "service": "SEO & Digital Marketing",
    "category": "Search · Campaign analytics",
    "description": "A reporting dashboard concept for search visibility, keyword tracking and digital campaign monitoring.",
    "image": "/design-concepts/growthsignal.webp"
  },
  {
    "name": "SocialManage",
    "service": "Social Media Management",
    "category": "Content planning · Meta campaigns",
    "description": "A social media workspace concept with a content calendar, campaign overview and illustrative engagement metrics.",
    "image": "/design-concepts/socialmanage.webp"
  },
  {
    "name": "Foodly",
    "service": "Mobile App Development",
    "category": "Food ordering · Delivery tracking",
    "description": "A mobile product concept showing restaurant discovery, ordering journeys and delivery tracking interfaces.",
    "image": "/design-concepts/foodly.webp"
  }
];

// Images are checked during rendering so an incomplete asset upload never creates broken previews.
// Local concept images become visible automatically on the next build once committed under public/design-concepts.
function getDesigns() {
  return [...manusDesigns, ...visualDesigns].filter(design => existsSync(join(process.cwd(), "public", design.image.slice(1))));
}

export default function DesignShowcase({ preview = false }) {
  const allDesigns = getDesigns();
  // Homepage selection spans software, commerce and mobile design.
  const featured = ["Nexora", "Lunara", "Foodly"];
  const designs = preview ? featured.map(name => allDesigns.find(design => design.name === name)).filter(Boolean) : allDesigns;
  return <section id="design-showcase" data-creto-design-concepts className="scroll-mt-28 bg-transparent px-6 py-16 sm:py-24 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="mb-12 max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#0759D6]">Independent design concepts</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#102744] sm:text-6xl">Design explorations.</h2>
        <p className="mt-5 text-base leading-7 text-[#405673]">Explore design concepts across our services. These are independent visual studies, not commissioned client projects, official business websites, live products or endorsements. Dashboard figures and other example content are illustrative, not actual client results.</p>
      </div>
      {preview ? <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">{designs.map((design,index)=><article key={design.name} data-creto-design-service={design.service} className={`group flex min-w-0 flex-col border-t border-[#CFDCE9] pt-4 ${index===0 ? "md:col-span-2" : ""}`}>
          <a href={design.image} target="_blank" rel="noreferrer" aria-label={`View full-size ${design.name} concept image`} className="block rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0759D6]">
            <div className="creto-concept-mockup relative aspect-[16/10] overflow-hidden rounded-md bg-[#FCFAF6]"><Image quality={75} src={design.image} alt={design.name+" — "+design.service+" independent concept"} fill sizes={index===0 ? "90vw" : "(max-width: 767px) 90vw, 45vw"} className="object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]"/></div>
          </a>
          <span className="mt-4 w-fit rounded-md border border-[#BBD8ED] bg-[#E6F3FB] px-3 py-1.5 text-xs font-semibold text-[#0759D6]">{design.service}</span>
          <h3 className="mt-3 text-xl font-semibold text-[#102744]">{design.name}</h3>
          <p className="mt-2 text-xs font-medium text-[#405673]">{design.category}</p>
          <p className="mt-3 flex-1 text-sm leading-7 text-[#405673]">{design.description}</p>
          <p className="mt-3 text-xs text-[#526278]">{design.url ? "Independent website concept · Created using Manus" : "Independent visual mockup · Illustrative content"}</p>
          <a href={design.image} target="_blank" rel="noreferrer" aria-label={`Enlarge ${design.name} concept image`} className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-[#0759D6]">View design <Maximize2 size={16} aria-hidden="true"/></a>
          {design.url && <a href={design.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 w-fit items-center gap-2 text-xs text-[#405673] hover:underline">External concept (if available) <ArrowUpRight size={14} aria-hidden="true"/></a>}
        </article>)}</div> : <FilterableGrid label="Filter design concepts by service" gridClass="grid gap-x-8 gap-y-12 md:grid-cols-2" items={designs.map((design,index)=>({key:design.name,category:design.service,content:<article key={design.name} data-creto-design-service={design.service} className="group flex min-w-0 flex-col border-t border-[#CFDCE9] pt-4">
          <a href={design.image} target="_blank" rel="noreferrer" aria-label={`View full-size ${design.name} concept image`} className="block rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0759D6]">
            <div className="creto-concept-mockup relative aspect-[16/10] overflow-hidden rounded-md bg-[#FCFAF6]"><Image quality={75} src={design.image} alt={design.name+" — "+design.service+" independent concept"} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 33vw" className="object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]"/></div>
          </a>
          <span className="mt-4 w-fit rounded-md border border-[#BBD8ED] bg-[#E6F3FB] px-3 py-1.5 text-xs font-semibold text-[#0759D6]">{design.service}</span>
          <h3 className="mt-3 text-xl font-semibold text-[#102744]">{design.name}</h3>
          <p className="mt-2 text-xs font-medium text-[#405673]">{design.category}</p>
          <p className="mt-3 flex-1 text-sm leading-7 text-[#405673]">{design.description}</p>
          <p className="mt-3 text-xs text-[#526278]">{design.url ? "Independent website concept · Created using Manus" : "Independent visual mockup · Illustrative content"}</p>
          <a href={design.image} target="_blank" rel="noreferrer" aria-label={`Enlarge ${design.name} concept image`} className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-[#0759D6]">View design <Maximize2 size={16} aria-hidden="true"/></a>
          {design.url && <a href={design.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 w-fit items-center gap-2 text-xs text-[#405673] hover:underline">External concept (if available) <ArrowUpRight size={14} aria-hidden="true"/></a>}
        </article>}))}/>}
      {preview && <div className="mt-9 flex justify-center"><Link href="/projects#design-showcase" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0759D6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0878E8]">View all design concepts <ArrowUpRight size={16} aria-hidden="true"/></Link></div>}
    </div>
  </section>;
}
