import SectionDivider from "@/components/SectionDivider";
import { serviceContent } from "@/app/services/service-content";
import ContentGuide from "@/components/ContentGuide";
import { pageMetadata } from "@/lib/siteMetadata";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight, CheckCircle2, Code2, ShoppingBag, Smartphone,
  Palette, BrainCircuit, TrendingUp, Share2, Compass, Layers3,
  MessageCircle, ShieldCheck, Sparkles
} from "lucide-react";
import Navbar from "@/components/Navbar";
import MarketingFooter from "@/components/MarketingFooter";

export const metadata = pageMetadata({
  "title": "Business Portfolio",
  "description": "Explore Creto Studio's digital services, selected projects, independent concepts and collaborative process.",
  "path": "/portfolio"
});

const services = [
  { title: "Website Development", text: "Responsive business websites and tailored web experiences built around your goals.", Icon: Code2, group: "Digital products" },
  { title: "E-commerce Development", text: "Online storefronts and shopping experiences that help customers discover and purchase products.", Icon: ShoppingBag, group: "Digital products" },
  { title: "Mobile App Development", text: "Mobile product experiences planned around useful features and straightforward user journeys.", Icon: Smartphone, group: "Digital products" },
  { title: "UI/UX Design", text: "User-focused interfaces, thoughtful structure, wireframes and consistent visual systems.", Icon: Palette, group: "Design & technology" },
  { title: "AI & Software Solutions", text: "Custom software, AI-enabled applications and practical workflow automation.", Icon: BrainCircuit, group: "Design & technology" },
  { title: "SEO & Digital Marketing", text: "Search optimisation and digital marketing support to improve online visibility.", Icon: TrendingUp, group: "Digital growth" },
  { title: "Social Media Management", text: "Content planning, creative production and consistent social channel support.", Icon: Share2, group: "Digital growth" },
];

const projects = [
  { name: "Zero Point Meditation Center", category: "Wellness · Community", description: "A digital home for a meditation community, bringing programmes, teachings, events and membership journeys together.", url: "https://www.zeropointmeditationcenter.org/", image: "/CretoStudio.png", type: "Live project" },
  { name: "RipTides Grill & Bar", category: "Hospitality · Membership", description: "A restaurant website prototype and membership solution. Integration into the restaurant’s existing website is a separate step.", url: "https://riptidesgrillandbar.com/", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85", type: "Website prototype", illustrativeImage: true },
  { name: "Customize Ans", category: "Custom Fashion · E-commerce", description: "A creative fashion website showcasing personalised garment transformation, hand painting, patchwork and embroidery.", url: "https://customizeans.vercel.app/", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=85", type: "Live project", illustrativeImage: true },
  { name: "E-Learn Platform", category: "Education · Digital Platform", description: "A responsive learning experience designed to make educational content easier to discover and navigate.", url: "https://e-lern.vercel.app/", image: "/E-learn.png", type: "Live project" },
  { name: "Plumbing Kathmandu", category: "Local Services · Business Website", description: "A service-focused website that presents offerings clearly and helps local customers make enquiries.", url: "https://plumbing-kathmandu.vercel.app/", image: "/plumbing-Kathmandu.png", type: "Live project" },
  { name: "Shamu Cap Store", category: "Retail · E-commerce Concept", description: "A product-led storefront concept for presenting a focused collection and browsing products.", url: null, image: "/Shamu.png", type: "Concept preview" },
];

const designConcepts = [
  { name: "Ohana Cafe", category: "Restaurant · Hospitality", description: "A warm, welcoming cafe website concept exploring how a hospitality brand can present its menu, atmosphere and customer experience.", url: "https://ohanacafe-adavqb8h.manus.space", image: "/design-concepts/ohana-cafe.webp" },
  { name: "West Coast Contractors", category: "Construction · Home Services", description: "A professional contractor website concept focused on service presentation, trust and clear enquiry paths.", url: "https://westcoastroof-f2ybqgfv.manus.space", image: "/design-concepts/west-coast-contractors.webp" },
  { name: "Chef’s Choice", category: "Food · Business Website", description: "A food business website concept designed to showcase offerings with a clear, modern customer journey.", url: "https://chefschoice-dc8k2ikd.manus.space", image: "/design-concepts/chefs-choice.webp" },
];

const steps = [
  ["01", "Discover", "We learn about your business, audience, goals and practical requirements."],
  ["02", "Define", "We agree the project scope, priorities, deliverables and proposal before work begins."],
  ["03", "Design & build", "We create the experience with clear communication and review points along the way."],
  ["04", "Launch & support", "We prepare the agreed work for handover or launch and outline any ongoing support."],
];

const principles = [
  ["Purpose-led", "Start with the business goal and the people the work needs to serve."],
  ["Clear scope", "Agree deliverables, timing and pricing before a project begins."],
  ["Collaborative", "Keep communication and review part of the process from start to finish."],
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#102B4F] text-[#F5F8FC]">
      <Navbar />
      <main className="pt-[76px]">
        <section className="relative isolate overflow-hidden bg-[#030B1C] px-6 py-20 text-white sm:py-28">
          <div className="pointer-events-none absolute -right-28 -top-32 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#0878E8]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-48 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#20B9FF]/10 blur-3xl" />
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.24em] text-[#75C8FF]">Creto Studio · Business portfolio</p>
              <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">Digital thinking.<br/><span className="text-[#75C8FF]">Made practical.</span></h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100/80">We bring strategy, design and technology together to help businesses and organisations build a stronger digital presence, create useful products and connect with their audiences.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/contact?source=portfolio" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0759D6] to-[#0878E8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/30">Discuss a project <ArrowUpRight size={17}/></Link>
                <a href="#selected-work" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">View selected work <ArrowUpRight size={17}/></a>
              </div>
              <p className="mt-7 text-xs leading-6 text-blue-100/55">Independent digital services studio · Operating from Nepal · Open to projects across markets</p>
            </div>
            <div className="rounded-[2rem] border border-white/15 bg-white/[.06] p-7 shadow-2xl backdrop-blur-sm sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-5"><span className="text-xs font-bold uppercase tracking-[.2em] text-blue-100/65">Our capabilities</span><Sparkles className="text-[#7DD1FF]" size={21}/></div>
              <div className="grid grid-cols-2 gap-3 pt-6">
                {[[Layers3,"Digital products"],[Palette,"Creative design"],[BrainCircuit,"Smart technology"],[TrendingUp,"Digital growth"]].map(([Icon,label])=><div key={label} className="rounded-2xl border border-white/10 bg-white/[.05] p-5"><Icon className="mb-8 text-[#79CFFF]" size={22}/><p className="text-sm font-semibold text-white">{label}</p></div>)}
              </div>
              <p className="mt-6 text-sm leading-7 text-blue-100/70">One collaborative studio for connected digital work — with the right scope shaped around each project.</p>
            </div>
          </div>
        </section>

        <nav aria-label="Portfolio sections" className="sticky top-[76px] z-30 border-b border-[#375573] bg-[#102B4F] backdrop-blur">
          <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-6 py-3 text-xs font-semibold text-[#B7CAE4] sm:gap-8">
            {[["Studio","#studio"],["Services","#services"],["Work","#selected-work"],["Approach","#approach"],["Enquire","#enquire"]].map(([label,href])=><a key={href} href={href} className="whitespace-nowrap transition hover:text-[#8BD8FF]">{label}</a>)}
          </div>
        </nav>

        <SectionDivider variant="metal" />
        <section id="studio" className="scroll-mt-32 px-6 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#8BD8FF]">01 · The studio</p><h2 className="mt-4 text-3xl font-bold tracking-tight text-[#F5F8FC] sm:text-4xl">A flexible digital partner for your next stage.</h2></div>
            <div><p className="text-base leading-8 text-[#B7CAE4]">Creto Studio is an independently operated digital services studio working with businesses and organisations on their online presence and digital initiatives. We bring different disciplines together, starting with a clear understanding of the requirement and agreeing a realistic scope before delivery.</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-3">{principles.map(([title,body])=><div key={title} className="border-t-2 border-[#20B9FF] pt-4"><h3 className="text-base font-bold text-[#F5F8FC]">{title}</h3><p className="mt-2 text-sm leading-7 text-[#B7CAE4]">{body}</p></div>)}</div>
            </div>
          </div>
        </section>

        <SectionDivider variant="metal" />
        <section id="services" className="scroll-mt-32 bg-[#102B4F] px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#8BD8FF]">02 · Services & capabilities</p><h2 className="mt-4 text-3xl font-bold text-[#F5F8FC] sm:text-4xl">What we can help you create.</h2><p className="mt-4 text-sm leading-7 text-[#B7CAE4]">Choose a focused service or combine capabilities into a coordinated project. The final scope is tailored to your requirements.</p></div>
            <div className="mt-8 grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {services.map(({title,text:body,Icon,group},i)=>{
                const slug=["web-development","ecommerce","mobile-app-development","ui-ux-design","ai-software","digital-marketing","social-media-management"][i];
                const detail=serviceContent[slug];
                return <article key={title} data-creto-service-card className="creto-compact-card creto-premium-card rounded-2xl border p-5">
                  <div className="flex items-center justify-between gap-2"><span className="creto-compact-icon"><Icon size={22} aria-hidden="true"/></span><span className="text-[10px] font-bold uppercase tracking-wider text-[#8BD8FF]">{group}</span></div>
                  <h3 className="mt-4 text-lg font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-[#B7CAE4]">{body}</p>
                  <details className="creto-service-details mt-4"><summary className="creto-read-link"><span className="creto-read-more">Read more</span><span className="creto-read-less">Read less</span><span className="creto-detail-chevron" aria-hidden="true">⌄</span><span className="sr-only"> about {title}</span></summary><div className="border-t border-white/10 pt-4"><p className="text-sm leading-6 text-[#B7CAE4]">{detail.desc}</p><ul className="mt-3 space-y-2">{detail.items.map(item=><li key={item} className="flex gap-2 text-sm leading-6 text-[#B7CAE4]"><span aria-hidden="true" className="text-[#62C6FF]">•</span>{item}</li>)}</ul><Link href={`/services/${slug}`} className="creto-read-link mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#9DDEFF]">View full service page <ArrowUpRight size={16} aria-hidden="true"/></Link></div></details>
                </article>;
              })}
            </div>
            <Link href="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#8BD8FF]">Explore detailed services <ArrowUpRight size={16}/></Link>
          </div>
        </section>

        <SectionDivider variant="particles" />
        <section id="selected-work" className="scroll-mt-32 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#8BD8FF]">03 · Selected work</p><h2 className="mt-4 text-3xl font-bold text-[#F5F8FC] sm:text-4xl">Work shaped around different needs.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-[#B7CAE4]">A selection of websites and digital concepts across community, hospitality, fashion, education, local services and retail.</p></div><Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-[#8BD8FF]">Explore all projects <ArrowUpRight size={16}/></Link></div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project)=><article key={project.name} className="group overflow-hidden rounded-3xl border border-[#375573] bg-[#102B4F] shadow-[0_14px_42px_rgba(15,35,60,.06)] transition hover:-translate-y-1 hover:shadow-[0_20px_52px_rgba(15,35,60,.12)]">
                <div className="relative overflow-hidden bg-[#102B4F]"><Image src={project.image} alt={project.illustrativeImage ? project.category+" illustrative photograph" : project.name+" project preview"} width={900} height={600} sizes="(max-width: 768px) 100vw, 33vw" className="h-52 w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"/><span className="absolute left-4 top-4 rounded-full border border-white/70 bg-[#07182F]/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#F5F8FC]">{project.type}</span></div>
                <div className="p-6"><p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#8BD8FF]">{project.category}</p><h3 className="mt-3 text-xl font-bold text-[#F5F8FC]">{project.name}</h3><p className="mt-3 text-sm leading-7 text-[#B7CAE4]">{project.description}</p>{project.url?<a href={project.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#8BD8FF]">{project.type==="Website prototype"?"Explore website preview":"Visit live project"} <ArrowUpRight size={16}/></a>:<span className="mt-5 inline-flex text-sm font-semibold text-[#B7CAE4]">Concept preview · Coming soon</span>}</div>
              </article>)}
            </div>
            <div className="mt-20 border-t border-[#375573] pt-16">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[.22em] text-[#8BD8FF]">Design concepts</p>
                <h3 className="mt-4 text-3xl font-bold text-[#F5F8FC] sm:text-4xl">Explore ideas for your business.</h3>
                <p className="mt-4 text-sm leading-7 text-[#B7CAE4]">A dedicated collection of independent website concepts across different industries. Open each preview to explore the design direction; these are illustrative concepts, not completed client projects.</p>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {designConcepts.map((concept)=><article key={concept.name} className="group overflow-hidden rounded-3xl border border-[#375573] bg-[#102B4F] shadow-[0_14px_42px_rgba(15,35,60,.06)] transition hover:-translate-y-1 hover:shadow-[0_20px_52px_rgba(15,35,60,.12)]">
                  <a href={concept.url} target="_blank" rel="noreferrer" className="block">
                    <div className="relative h-52 overflow-hidden bg-[#102B4F]">
                      <Image fill sizes="(max-width: 768px) 100vw, 50vw" quality={75}  src={concept.image} alt={concept.name+" website design concept preview"} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
                      <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-[#07182F]/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#F5F8FC]">Design concept</span>
                    </div>
                    <div className="p-6">
                      <p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#8BD8FF]">{concept.category}</p>
                      <h4 className="mt-3 text-xl font-bold text-[#F5F8FC]">{concept.name}</h4>
                      <p className="mt-3 text-sm leading-7 text-[#B7CAE4]">{concept.description}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#8BD8FF]">Explore design concept <ArrowUpRight size={16}/></span>
                    </div>
                  </a>
                </article>)}
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="metal" />
        <section id="approach" className="scroll-mt-32 bg-[#030B1C] px-6 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#75C8FF]">04 · Our approach</p><h2 className="mt-4 text-3xl font-bold sm:text-4xl">A clear process. Thoughtful delivery.</h2><p className="mt-4 text-sm leading-7 text-blue-100/65">Good collaboration starts with shared expectations and a practical plan.</p></div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([n,title,body])=><div key={n} className="border-t border-[#248FEA]/50 pt-5"><p className="text-sm font-bold tracking-[.18em] text-[#67C5FF]">{n}</p><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-blue-100/65">{body}</p></div>)}</div>
          </div>
        </section>

        <SectionDivider variant="metal" />
        <section id="enquire" className="scroll-mt-32 px-6 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#8BD8FF]">05 · Working together</p><h2 className="mt-4 text-3xl font-bold text-[#F5F8FC] sm:text-4xl">Let&apos;s make the next step clear.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-[#B7CAE4]">Tell us what you want to build, improve or grow. We review each enquiry to understand the requested service, business location, project scope and timeline, then confirm a suitable proposal and applicable pricing before work begins.</p><div className="mt-7 space-y-3 text-sm text-[#B7CAE4]">{["Project scope and deliverables are agreed in writing before commencement.","Pricing is confirmed according to business location and project requirements.","Payment schedule, timelines and any third-party costs are outlined in the proposal."].map(x=><p key={x} className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-[#8BD8FF]" size={17}/>{x}</p>)}</div></div>
            <div className="rounded-3xl border border-[#375573] bg-[#102B4F] p-8 sm:p-10"><ShieldCheck size={27} className="text-[#8BD8FF]"/><h3 className="mt-5 text-xl font-bold text-[#F5F8FC]">An independent digital studio</h3><p className="mt-3 text-sm leading-7 text-[#B7CAE4]">Creto Studio currently operates independently during its initial trial period. This portfolio does not present the studio as an incorporated company or imply certifications, partnerships or endorsements that have not been stated.</p><Link href="/packages" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#8BD8FF]">View service packages & pricing <ArrowUpRight size={16}/></Link></div>
          </div>
        </section>

        <SectionDivider variant="ribbon" />
        <section className="bg-gradient-to-r from-[#0648B2] via-[#0759D6] to-[#0878E8] px-6 py-16 text-white sm:py-20">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 lg:flex-row lg:items-center"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-blue-100">Have a project in mind?</p><h2 className="mt-4 text-3xl font-bold sm:text-4xl">Let&apos;s start with a conversation.</h2><p className="mt-4 text-sm leading-7 text-blue-50/85">Share your idea and we&apos;ll help define a practical way forward.</p></div><Link href="/contact?source=portfolio" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#102B4F] px-7 py-3.5 text-sm font-bold text-[#8BD8FF]">Start an enquiry <ArrowUpRight size={17}/></Link></div>
        </section>
      <SectionDivider variant="metal" />
        <ContentGuide page="portfolio"/></main>
      <SectionDivider variant="metal" />
        <MarketingFooter />
    </div>
  );
}
