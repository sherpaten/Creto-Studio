import SectionDivider from "@/components/SectionDivider";
import ContentGuide from "@/components/ContentGuide";
import { pageMetadata } from "@/lib/siteMetadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageIntro from "@/components/PageIntro";
import About from "@/components/About";
import Team from "@/components/Team";
import MarketingFooter from "@/components/MarketingFooter";

export const metadata = pageMetadata({
  "title": "About Us",
  "description": "Meet Creto Studio, an independent digital services studio bringing strategy, design and technology together.",
  "path": "/about"
});

const commitments = [
  { number: "01", title: "Understand the real need", text: "We begin by learning about your business, your audience and the challenge you want to solve. That context helps us focus on the work that will make a meaningful difference." },
  { number: "02", title: "Plan with purpose", text: "We shape the scope, priorities, user journey and technical direction before moving into delivery. You understand what is being built and why." },
  { number: "03", title: "Create with care", text: "Design and engineering work together to create responsive, accessible and maintainable digital experiences across devices." },
  { number: "04", title: "Support what comes next", text: "Launch is a milestone, not the finish line. We can help refine, maintain and improve your digital presence as your organisation evolves." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen creto-fluid-page">
      <Navbar />
      <PageIntro
        eyebrow="ABOUT CRETO STUDIO"
        title="A creative technology partner,"
        accent="built around your ambition."
        description="We bring strategy, design and engineering together to turn business ideas into useful digital experiences. From a first website to a custom platform, we help organisations make thoughtful decisions and move forward with confidence."
      />
      <main id="main-content" tabIndex={-1}>
        <section className="relative overflow-hidden bg-transparent py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-[1.1fr_.9fr] lg:gap-16 lg:px-8">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">Who we are</p>
              <h2 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-[#102744] sm:text-6xl">Good technology starts with understanding people.</h2>
              <p className="mt-6 text-base leading-8 text-[#405673]">Creto Studio is a digital creative and technology studio based in Nepal. We work across web development, e-commerce, mobile applications, user experience, custom software and digital growth. Our work is grounded in a simple idea: technology should make things clearer, easier and more useful.</p>
              <p className="mt-4 text-base leading-8 text-[#405673]">Every organisation has its own goals, customers and constraints. We take time to understand those details, then bring the right mix of creative thinking and technical execution to the project. The result is work shaped around a real purpose—not a one-size-fits-all template.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { label: "Strategy", href: "#approach", description: "Our approach and process" },
                  { label: "Design", href: "/services/ui-ux-design", description: "UI/UX design services" },
                  { label: "Engineering", href: "/services/web-development", description: "Web development services" },
                  { label: "Digital growth", href: "/services/digital-marketing", description: "SEO and digital marketing services" },
                ].map(({ label, href, description }) => (
                  <Link key={label} href={href} aria-label={label + " — " + description} className="group inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#58BFFF]/40 bg-[#FCFAF6] px-4 py-2 text-xs font-semibold text-[#405673] transition-colors hover:border-[#0759D6] hover:bg-[#E6F3FB] hover:text-[#0759D6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0759D6]">
                    {label}<ArrowUpRight size={13} aria-hidden="true" className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"/>
                  </Link>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] border border-[#38AFFF]/20" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[#CFDCE9] bg-[#FCFAF6]">
                <Image
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80"
                  alt="A collaborative team working together around a table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={78}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041126]/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6]/95 p-5 backdrop-blur-md">
                  <p className="text-xs font-bold uppercase tracking-[.18em] text-[#0759D6]">Our point of view</p>
                  <p className="mt-2 text-lg font-semibold leading-snug text-[#102744]">Thoughtful ideas. Practical technology. Work that moves you forward.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="metal" />
        <About />

        <SectionDivider variant="particles" />
        <section id="approach" className="relative scroll-mt-28 overflow-hidden bg-transparent py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">Working with Creto</p>
              <h2 className="text-3xl font-bold leading-tight text-[#102744] sm:text-4xl">A clear process, built around collaboration.</h2>
              <p className="mt-5 text-base leading-8 text-[#405673]">Good digital work comes from asking the right questions, communicating openly and making considered decisions. We keep you close to the process, explain the choices being made and make the next steps clear.</p>
            </div>
            <div className="mt-12 divide-y divide-[#CFDCE9] border-y border-[#CFDCE9]">
              {commitments.map((item) => (
                <article key={item.number} className="grid gap-4 py-8 sm:grid-cols-[.2fr_1fr_1.2fr] sm:items-start">
                  <p className="text-4xl font-semibold text-[#0759D6]">{item.number}</p>
                  <h3 className="text-2xl font-semibold text-[#102744]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#405673]">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SectionDivider variant="metal" />
        <Team />

        <SectionDivider variant="metal" />
        <section className="bg-transparent py-16 sm:py-20">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#0759D6]">Let&apos;s build something useful</p>
              <h2 className="mt-3 text-2xl font-bold text-[#102744] sm:text-3xl">Have a project in mind?</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#405673]">Tell us what you are working towards. We can help you explore the right scope, priorities and next steps.</p>
            </div>
            <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0878E8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#20B9FF]">Start a conversation <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      <SectionDivider variant="particles" />
        <ContentGuide page="about"/></main>
      <SectionDivider variant="metal" />
        <MarketingFooter />
    </div>
  );
}
