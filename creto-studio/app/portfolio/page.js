import SectionDivider from "@/components/SectionDivider";
import { serviceContent } from "@/app/services/service-content";
import ContentGuide from "@/components/ContentGuide";
import Projects from "@/components/Projects";
import ResourceSection from "@/components/ResourceSection";
import DesignShowcase from "@/components/DesignShowcase";
import { pageMetadata } from "@/lib/siteMetadata";
import Link from "next/link";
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
    <div className="min-h-screen creto-fluid-page text-[#102744]">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="pt-[76px]">
        <section className="relative isolate overflow-hidden bg-transparent px-6 py-20 text-[#102744] sm:py-28">
          <div className="pointer-events-none absolute -right-28 -top-32 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#0878E8]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-48 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#20B9FF]/10 blur-3xl" />
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.24em] text-[#0759D6]">Creto Studio · Business portfolio</p>
              <h1 className="mt-6 max-w-4xl creto-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Digital thinking.<br/><span className="text-[#0759D6]">Made practical.</span></h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#405673]">We bring strategy, design and technology together to help businesses and organisations build a stronger digital presence, create useful products and connect with their audiences.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/contact?source=portfolio" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0759D6] to-[#0878E8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/30">Discuss a project <ArrowUpRight size={17}/></Link>
                <a href="#selected-work" className="inline-flex items-center gap-2 rounded-full border border-[#CFDCE9] px-6 py-3.5 text-sm font-semibold text-[#102744] transition hover:bg-white/75">View selected work <ArrowUpRight size={17}/></a>
              </div>
              <p className="mt-7 text-xs leading-6 text-[#405673]">Independent digital services studio · Operating from Nepal · Open to projects across markets</p>
            </div>
            <div className="rounded-[2rem] border border-[#CFDCE9] bg-white/75 p-7 shadow-2xl backdrop-blur-sm sm:p-9">
              <div className="flex items-center justify-between border-b border-[#CFDCE9] pb-5"><span className="text-xs font-bold uppercase tracking-[.2em] text-[#405673]">Our capabilities</span><Sparkles className="text-[#0759D6]" size={21}/></div>
              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 pt-6">
                {[[Layers3,"Digital products"],[Palette,"Creative design"],[BrainCircuit,"Smart technology"],[TrendingUp,"Digital growth"]].map(([Icon,label])=><div key={label} className="rounded-2xl border border-[#CFDCE9] bg-white/75 p-5"><Icon className="mb-8 text-[#0759D6]" size={22}/><p className="text-sm font-semibold text-[#102744]">{label}</p></div>)}
              </div>
              <p className="mt-6 text-sm leading-7 text-[#405673]">One collaborative studio for connected digital work — with the right scope shaped around each project.</p>
            </div>
          </div>
        </section>

        <nav aria-label="Portfolio sections" className="sticky top-[76px] z-30 border-b border-[#CFDCE9] bg-[#FCFAF6] backdrop-blur">
          <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-6 py-3 text-xs font-semibold text-[#405673] sm:gap-8">
            {[["Studio","#studio"],["Services","#services"],["Work","#selected-work"],["Approach","#approach"],["Enquire","#enquire"]].map(([label,href])=><a key={href} href={href} className="inline-flex min-h-11 items-center whitespace-nowrap transition hover:text-[#0759D6] hover:underline underline-offset-4">{label}</a>)}
          </div>
        </nav>

        <SectionDivider variant="metal" />
        <section id="studio" className="scroll-mt-32 px-6 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">01 · The studio</p><h2 className="mt-4 text-3xl font-bold tracking-tight text-[#102744] sm:text-4xl">A flexible digital partner for your next stage.</h2></div>
            <div><p className="text-base leading-8 text-[#405673]">Creto Studio is an independently operated digital services studio working with businesses and organisations on their online presence and digital initiatives. We bring different disciplines together, starting with a clear understanding of the requirement and agreeing a realistic scope before delivery.</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-3">{principles.map(([title,body])=><div key={title} className="border-t-2 border-[#20B9FF] pt-4"><h3 className="text-base font-bold text-[#102744]">{title}</h3><p className="mt-2 text-sm leading-7 text-[#405673]">{body}</p></div>)}</div>
            </div>
          </div>
        </section>

        <SectionDivider variant="metal" />
        <section id="services" className="scroll-mt-32 bg-transparent px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">02 · Services & capabilities</p><h2 className="mt-4 text-3xl font-bold text-[#102744] sm:text-4xl">What we can help you create.</h2><p className="mt-4 text-sm leading-7 text-[#405673]">Choose a focused service or combine capabilities into a coordinated project. The final scope is tailored to your requirements.</p></div>
            <div className="mt-8 grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {services.map(({title,text:body,Icon,group},i)=>{
                const slug=["web-development","ecommerce","mobile-app-development","ui-ux-design","ai-software","digital-marketing","social-media-management"][i];
                const detail=serviceContent[slug];
                return <article key={title} data-creto-service-card className="creto-compact-card creto-premium-card rounded-2xl border p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2"><span className="creto-compact-icon"><Icon size={22} aria-hidden="true"/></span><span className="text-[10px] font-bold uppercase tracking-wider text-[#0759D6]">{group}</span></div>
                  <h3 className="mt-4 text-lg font-bold text-[#102744]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#405673]">{body}</p>
                  <details className="creto-service-details mt-4"><summary className="creto-read-link"><span className="creto-read-more">Read more</span><span className="creto-read-less">Read less</span><span className="creto-detail-chevron" aria-hidden="true">⌄</span><span className="sr-only"> about {title}</span></summary><div className="border-t border-[#CFDCE9] pt-4"><p className="text-sm leading-6 text-[#405673]">{detail.desc}</p><ul className="mt-3 space-y-2">{detail.items.map(item=><li key={item} className="flex gap-2 text-sm leading-6 text-[#405673]"><span aria-hidden="true" className="text-[#0759D6]">•</span>{item}</li>)}</ul><Link href={`/services/${slug}`} className="creto-read-link mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0759D6]">View full service page <ArrowUpRight size={16} aria-hidden="true"/></Link></div></details>
                </article>;
              })}
            </div>
            <Link href="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#0759D6]">Explore detailed services <ArrowUpRight size={16}/></Link>
          </div>
        </section>

        <SectionDivider variant="particles" />
        <div id="selected-work" className="scroll-mt-32">
          <Projects />
          <SectionDivider variant="metal" />
          <ResourceSection collection="case-studies" id="case-studies" />
          <SectionDivider variant="metal" />
          <DesignShowcase />
        </div>

        <SectionDivider variant="metal" />
        <section id="approach" className="scroll-mt-32 bg-transparent px-6 py-20 text-[#102744] sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">04 · Our approach</p><h2 className="mt-4 text-3xl font-bold sm:text-4xl">A clear process. Thoughtful delivery.</h2><p className="mt-4 text-sm leading-7 text-[#405673]">Good collaboration starts with shared expectations and a practical plan.</p></div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([n,title,body])=><div key={n} className="border-t border-[#248FEA]/50 pt-5"><p className="text-sm font-bold tracking-[.18em] text-[#0759D6]">{n}</p><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-[#405673]">{body}</p></div>)}</div>
          </div>
        </section>

        <SectionDivider variant="metal" />
        <section id="enquire" className="scroll-mt-32 px-6 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">05 · Working together</p><h2 className="mt-4 text-3xl font-bold text-[#102744] sm:text-4xl">Let&apos;s make the next step clear.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-[#405673]">Tell us what you want to build, improve or grow. We review each enquiry to understand the requested service, business location, project scope and timeline, then confirm a suitable proposal and applicable pricing before work begins.</p><div className="mt-7 space-y-3 text-sm text-[#405673]">{["Project scope and deliverables are agreed in writing before commencement.","Pricing is confirmed according to business location and project requirements.","Payment schedule, timelines and any third-party costs are outlined in the proposal."].map(x=><p key={x} className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-[#0759D6]" size={17}/>{x}</p>)}</div></div>
            <div className="rounded-3xl border border-[#CFDCE9] bg-[#FCFAF6] p-8 sm:p-10"><ShieldCheck size={27} className="text-[#0759D6]"/><h3 className="mt-5 text-xl font-bold text-[#102744]">An independent digital studio</h3><p className="mt-3 text-sm leading-7 text-[#405673]">Creto Studio currently operates independently during its initial trial period. This portfolio does not present the studio as an incorporated company or imply certifications, partnerships or endorsements that have not been stated.</p><Link href="/packages" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0759D6]">View service packages & pricing <ArrowUpRight size={16}/></Link></div>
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
