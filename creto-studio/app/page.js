import SectionDivider from "@/components/SectionDivider";
import ContentGuide from "@/components/ContentGuide";
import { pageMetadata } from "@/lib/siteMetadata";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServicesGrid from "../components/ServicesGrid";
import Projects from "../components/Projects";
import DesignShowcase from "../components/DesignShowcase";
import Process from "../components/Process";
import MarketingFooter from "../components/MarketingFooter";

export const metadata = pageMetadata({
  "title": "Creto Studio | Web Development, Mobile Apps & Digital Solutions",
  "description": "Creto Studio designs and develops websites, mobile apps, online stores, custom software and digital marketing solutions for businesses.",
  "path": "/",
  "home": true
});

function HomeCallout() {
  return (
    <section className="creto-premium-callout relative overflow-hidden bg-transparent px-6 py-24 text-[#102744] sm:py-32">
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.24em] text-[#0759D6]">A better next step starts here</p>
          <h2 className="creto-display mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Have an idea worth building?</h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#405673]">Tell us what you want to create or improve. We’ll help you shape the idea into a practical plan.</p>
        </div>
        <div className="creto-story-panel creto-enquiry-panel flex flex-col gap-4 rounded-3xl border border-[#CFDCE9] bg-white/75 p-7 sm:p-9">
          {["A clear conversation about your goals","A practical view of possible next steps","A solution shaped around your business"].map((item)=><div key={item} className="flex items-start gap-3 text-sm text-[#405673]"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#0759D6]"/>{item}</div>)}
          <Link href="/contact" className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#0759D6] to-[#0878E8] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5">Start a project <ArrowUpRight size={17}/></Link>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen creto-fluid-page">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <section className="mx-auto max-w-7xl px-6 py-10 sm:py-12"><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#0759D6]">Explore Creto Studio</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Find the right starting point.</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[["Plan your budget","Use our published package prices or request a custom quote.","/packages#project-estimator"],["Explore case studies","See what selected projects demonstrate, with clear scope and evidence.","/portfolio#case-studies"],["Find your industry","Explore solutions for restaurants, retailers, education and service businesses.","/projects#industry-solutions"],["Read Creto Insights","Practical guides for building and growing a digital presence.","/resources/insights"]].map(([title,desc,href],index)=><article key={href} className={`creto-compact-card group flex flex-col rounded-2xl border p-6 sm:p-7 ${index===0 || index===3 ? "lg:col-span-2" : ""}`}><span aria-hidden="true" className="mb-5 text-xs font-semibold tracking-widest text-[#0759D6]">0{index+1} /</span><h3 className="text-lg font-semibold text-[#102744]">{title}</h3><p className="mb-4 mt-3 flex-1 text-sm leading-6 text-[#405673]">{desc}</p><Link href={href} className="creto-read-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0759D6]">{title === "Plan your budget" ? "Open estimator" : title === "Explore case studies" ? "View case studies" : title === "Find your industry" ? "View industries" : "Read insights"}<ArrowUpRight size={16} aria-hidden="true"/></Link></article>)}</div></section><SectionDivider variant="metal" />

        <ServicesGrid />
        <SectionDivider variant="ribbon" />
        <Projects />
        <SectionDivider variant="particles" animated />
        <DesignShowcase preview />
        <SectionDivider variant="metal" />
        <Process />
        <SectionDivider variant="particles" />
        <ContentGuide page="home" />
        <SectionDivider variant="ribbon" animated />
        <HomeCallout />
      </main>
      <SectionDivider variant="metal" />
        <MarketingFooter />
    </div>
  );
}
