import SectionDivider from "@/components/SectionDivider";
import FilterableGrid from "@/components/FilterableGrid";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    image: "/CretoStudio.png",
    title: "Zero Point Meditation Center",
    category: "Non-profit · Wellness & Community",
    summary: "A digital home for a non-profit meditation community, bringing its programmes, teachings, events and community membership together in one accessible experience.",
    scope: ["Community information and teachings", "Class and event discovery", "Membership and visitor journeys"],
    url: "https://www.zeropointmeditationcenter.org/",
    action: "Visit live website",
    featured: true,
  },
  {
    image: null,
    title: "RipTides Grill & Bar",
    category: "Hospitality · Restaurant Website & Membership",
    summary: "A restaurant website prototype and membership solution, developed to support member registration, sign-in and account management. Integration into the restaurant’s existing website is a separate step.",
    scope: ["Restaurant website and customer information", "Membership registration and secure member login", "Member account, access and membership management"],
    url: "https://riptidescocktailsandgrills.com/",
    status: "Website prototype",
    action: "Explore website preview",
  },
  {
    image: "/project-previews/customize-ans.webp",
    title: "Customize Ans",
    category: "Custom Fashion · Wearable Art",
    summary: "A creative fashion website for transforming customer-provided garments into unique, personal expressions through hand painting, patchwork, embroidery and other custom techniques.",
    scope: ["Custom garment transformation", "Hand painting, patchwork and embroidery", "A visual showcase for personalised wearable art"],
    url: "https://customizeans.vercel.app/",
    action: "Visit live website",
  },
  {
    image: "/E-learn.png",
    title: "E-Learn Platform",
    category: "Education Platform",
    summary: "A digital learning experience designed to make educational content easier to discover, navigate and access across devices.",
    scope: ["Learning content structure", "Course-focused browsing", "Responsive interface design"],
    url: "https://e-lern.vercel.app/",
    action: "Visit live website",
  },
  {
    image: "/plumbing-Kathmandu.png",
    title: "Plumbing Kathmandu",
    category: "Service Business Website",
    summary: "A service-focused web experience that presents core offerings clearly and gives local customers a straightforward way to explore services and make enquiries.",
    scope: ["Service and information pages", "Mobile-friendly customer journey", "Enquiry-focused structure"],
    url: "https://plumbing-kathmandu.vercel.app/",
    action: "Visit live website",
  },
  {
    image: "/Shamu.png",
    title: "Shamu Cap Store",
    category: "E-Commerce Demo",
    summary: "A product-led storefront concept for presenting a focused collection and making it easier for customers to browse products.",
    scope: ["Product presentation", "Storefront browsing experience", "Commerce-ready layout"],
    status: "Demo coming soon",
    action: "Demo coming soon",
  },
];


const demoProjects = [
  {
    title: "Creto Commerce",
    platform: "Medusa",
    category: "E-commerce platform",
    summary: "A storefront concept for brands that need a polished way to present products, organise collections and guide shoppers from discovery to checkout. The preview includes sample products and a demo shopping journey.",
    focus: "Product catalogue · Shopping bag · Demo checkout",
    image: "/project-previews/commerce.webp",
    url: "https://creto-commerce-demo.vercel.app/",
  },
  {
    title: "Creto Commerce Pro",
    platform: "Saleor",
    category: "Headless commerce",
    summary: "A more premium commerce concept focused on product storytelling, considered presentation and a smooth browsing experience. Explore curated sample products and an interactive shopping journey.",
    focus: "Headless storefront concept · Product catalogue · Shopping journey",
    image: "/project-previews/commerce-pro-illustration.svg",
    illustrated: true,
    url: "https://creto-commerce-pro.vercel.app/",
  },
  {
    title: "Creto Operations",
    platform: "Appsmith",
    category: "Business dashboard",
    summary: "A central workspace concept that brings business information into one view. Explore sample performance indicators, operational records and workflow-focused dashboard layouts.",
    focus: "Operations dashboard · Sample data · Workflow tools",
    image: "/project-previews/operations.webp",
    url: "https://creto-operations.vercel.app/",
  },
  {
    title: "Creto Content Studio",
    platform: "Wagtail",
    category: "CMS-powered website",
    summary: "A publishing-focused website concept for teams that need to organise articles, share updates and present information in a consistent editorial experience.",
    focus: "Content presentation · Editorial design · CMS concept",
    image: "/project-previews/content-studio-illustration.svg",
    illustrated: true,
    url: "https://creto-content-studio.vercel.app/",
  },
];


function ProjectCard({ project, detailed = false, feature = false }) {
  return <article data-creto-project-card className={`group min-w-0 border-t border-[#CFDCE9] pt-5 ${feature ? "grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-center" : ""}`}>
    {project.image ? <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-[#FCFAF6]"><Image src={project.image} alt={project.title + " project preview"} fill sizes={feature ? "(max-width: 1023px) 90vw, 60vw" : "(max-width: 768px) 90vw, 45vw"} quality={75} className="object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025]"/></div> : null}
    <div><p className="mt-5 text-xs font-semibold text-[#0759D6]">{project.status || "Published website"} · {project.category}</p>
    <h3 className={feature ? "mt-3 text-3xl sm:text-5xl font-semibold text-[#102744]" : "mt-2 text-xl font-semibold text-[#102744]"}>{project.title}</h3>
    <p className="mt-3 text-sm leading-7 text-[#405673]">{project.summary}</p>
    {detailed && <ul className="mt-4 space-y-2 text-sm leading-6 text-[#405673]">{project.scope.map(item=><li key={item} className="border-l border-[#CFDCE9] pl-3">{item}</li>)}</ul>}
    {project.url ? <a href={project.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6]">{project.action} <ArrowUpRight size={16}/></a> : <Link href="/contact" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6]">Discuss a similar project <ArrowUpRight size={16}/></Link>}
  </div></article>;
}

export default function Projects({ detailed = false }) {
  const client = projects.find(project => project.title.startsWith("RipTides"));
  const websites = projects.filter(project => project.url && project !== client);
  const store = projects.find(project => project.title === "Shamu Cap Store");
  return <section id="projects" className="bg-transparent px-6 py-16 sm:py-24 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#0759D6]">Selected work</p><h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#102744] sm:text-5xl">{detailed ? "Websites and client work" : "Explore our work."}</h2><p className="mt-4 text-base leading-7 text-[#405673]">Published website examples and client solutions. Prototypes and independent demos are identified separately; a published link does not imply a commissioned engagement.</p></div>
        {!detailed && <Link href="/projects" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-[#CFDCE9] px-5 py-3 text-sm font-semibold text-[#102744]">View all projects <ArrowUpRight size={16}/></Link>}
      </div>
      {!detailed ? <div className="grid gap-12 md:grid-cols-2">{websites.filter(project=>project.image).slice(0,3).map((project,index)=><div key={project.title} className={index===0 ? "md:col-span-2" : ""}><ProjectCard project={project} feature={index===0}/></div>)}</div> : <>
        <div className="mb-12 border-l-2 border-[#0759D6] bg-[#FCFAF6] p-6 sm:p-9" data-creto-client-work>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0759D6]">Client work · Membership solution</p>
          <h3 className="mt-3 text-2xl font-semibold text-[#102744]">RipTides Grill &amp; Bar</h3>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#405673]">A membership system developed for the restaurant, including member registration, secure sign-in, account management and staff QR verification. The linked restaurant website is operated separately and is not presented as a Creto-built website. A public membership screenshot is not currently available.</p>
          <a href={client.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6]">Visit restaurant website (external) <ArrowUpRight size={16}/></a><Link href="/resources/case-studies/riptides-membership" className="ml-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6]">Read membership case study <ArrowUpRight size={16}/></Link>
        </div>
        <FilterableGrid label="Filter website projects" gridClass="grid gap-8 md:grid-cols-2 xl:grid-cols-3" items={websites.map(project=>({key:project.title,category:project.category.split(" · ")[0],content:<ProjectCard project={project} detailed/>}))}/>
        <Link href="/resources/case-studies" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#CFDCE9] bg-white/75 px-5 text-sm font-semibold text-[#0759D6]">Explore project case studies <ArrowUpRight size={16}/></Link><div className="mt-12"><SectionDivider variant="ribbon" /></div>
        <section id="product-lab" className="mt-20 border-t border-[#CFDCE9] pt-12">
          <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-wider text-[#0759D6]">Product Lab</p><h3 className="mt-3 text-3xl font-semibold text-[#102744]">Experiments and interactive demos</h3><p className="mt-4 text-sm leading-7 text-[#405673]">Studio-built demonstrations, not client commissions. Preview interfaces use sample content and workflows; live payments and backend integrations are not represented as production-ready.</p></div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {demoProjects.map(project => (
              <article key={project.title} data-creto-product-demo className="min-w-0">
                <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} demo`} className="block rounded-xl">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#07111F]">
                    <Image src={project.image} alt={project.title + (project.illustrated ? " illustrated interface preview" : " actual demo interface preview")} fill unoptimized={project.illustrated || undefined} quality={75} sizes="(max-width: 639px) 90vw, (max-width: 1279px) 45vw, 290px" className="object-contain"/>
                  </div>
                </a>
                <p className="mt-3 text-[11px] font-semibold leading-5 text-[#0759D6]">{project.category} · {project.platform}</p>
                <h4 className="mt-1 text-lg font-semibold leading-snug text-[#102744]">{project.title}</h4>
                {project.illustrated && <p className="mt-1 text-[11px] leading-4 text-[#526278]">Illustrated preview</p>}
                <p className="mt-2 text-sm leading-6 text-[#405673]">{project.summary}</p>
                <p className="mb-3 mt-2 text-xs leading-5 text-[#405673]">{project.focus}</p>
                <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6]">Open demo <ArrowUpRight size={16} aria-hidden="true"/></a>
              </article>
            ))}
          </div>
          <article className="creto-compact-card mt-5 flex flex-col items-start gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:p-5">
            {store.image && <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg bg-[#FCFAF6] sm:w-44"><Image src={store.image} alt={store.title + " concept preview"} fill quality={75} sizes="(max-width: 639px) 90vw, 176px" className="object-contain"/></div>}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#0759D6]">{store.status} · {store.category}</p>
              <h4 className="mt-1 text-lg font-semibold text-[#102744]">{store.title}</h4>
              <p className="mt-2 text-sm leading-6 text-[#405673]">{store.summary}</p>
              <p className="mt-2 text-xs leading-5 text-[#405673]">{store.scope.join(" · ")}</p>
            </div>
            <Link href="/contact" className="creto-read-link inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-[#0759D6]">Discuss a similar project <ArrowUpRight size={16} aria-hidden="true"/></Link>
          </article>
        </section>
      </>}
      {!detailed && <Link href="/projects" className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#0759D6] px-6 py-3 text-sm font-semibold text-white">View all projects <ArrowUpRight size={16}/></Link>}
    </div>
  </section>;
}
