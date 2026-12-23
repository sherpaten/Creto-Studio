"use client";

import SectionDivider from "@/components/SectionDivider";
import ProjectEstimator from "@/components/ProjectEstimator";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, CheckCircle2, ChevronDown, CircleHelp, MapPin, MonitorSmartphone, Share2, Sparkles, Target, Video, Zap, LayoutGrid, Rocket, Laptop, Layers3, ShieldCheck } from "lucide-react";
import { markets } from "@/lib/packages";

const faqs = [
  ["Can I customise a package?", "Yes. The listed packages provide a clear starting scope. If you need different features, quantities or a combination of services, tell us about your requirements and we can prepare a tailored proposal."],
  ["Are domain and hosting included?", "Domain registration and hosting are not included unless they are specifically listed in your quotation. We can help you select and configure the right options."],
  ["How do monthly packages work?", "Monthly services are billed in advance. Deliverables, publishing schedule and start date are agreed before the service begins. Unused monthly deliverables do not automatically roll over unless agreed in writing."],
  ["Can I combine more than one package?", "Absolutely. For example, a business website can be paired with social media management or video content. We will confirm the combined scope and pricing before you proceed."],
  ["What happens if I need extra revisions or work outside the package?", "The included revision allowance and deliverables are listed in each package. Additional work or requests outside the agreed scope are discussed and quoted separately."],
  ["Which regional price applies to my business?", "Nepal pricing is intended for eligible Nepal-based clients. International pricing applies to clients based outside Nepal. We confirm your business location and project requirements during the enquiry process before issuing a quotation."]
];


const filters = [
  { id: "all", label: "All packages", icon: LayoutGrid },
  { id: "website", label: "Websites", icon: Laptop },
  { id: "social", label: "Social media", icon: Share2 },
  { id: "video", label: "Video content", icon: Video },
  { id: "growth", label: "Digital growth", icon: Target },
];
const packageStyles = {
  "starter-website": { icon: Rocket, filter: "website", area: "starter" },
  "business-website": { icon: Laptop, filter: "website", area: "business" },
  "social-media": { icon: Share2, filter: "social", area: "social" },
  "video-content": { icon: Video, filter: "video", area: "video" },
  "digital-growth": { icon: Target, filter: "growth", area: "growth" },
};

function PackageCard({ item, market, marketKey, expanded, onToggle, onEstimate }) {
  const { icon: Icon, area } = packageStyles[item.id];
  const dark = item.popular || item.id === "digital-growth";
  const billing = item.unit === "one-time" ? "One-time project fee" : item.unit === "per month" ? "Per month" : "Fixed package total";
  return <article data-package-id={item.id} className={`creto-package-card creto-package-v2-card ${dark ? "creto-package-v2-dark" : ""} ${item.popular ? "creto-package-v2-featured" : ""}`} style={{ "--package-area": area }}>
    <div className="creto-package-wave" aria-hidden="true"/>
    <div className="relative flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="creto-package-v2-icon"><Icon size={27} strokeWidth={1.8} aria-hidden="true"/></span>
        <div className="min-w-0 flex-1"><p className="creto-package-v2-category">{item.category}</p><h3 className="text-xl font-semibold leading-tight sm:text-2xl">{item.name}</h3></div>
      </div>
      {item.popular && <span className="creto-package-v2-badge">Featured package</span>}
      <p className="creto-package-v2-muted text-sm leading-6">{item.intro}</p>
      <div className="creto-package-v2-price">
        <span className="text-xs font-semibold">{market.currency}</span><span className="text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">{item.price}</span>
        <span className="creto-package-v2-muted text-xs">{billing}</span>
      </div>
      {item.breakdown && <div className="rounded-xl border border-[#CFDCE9] bg-[#EAF3FA] p-3 text-[#102744]" data-package-breakdown>
        <p className="mb-2 text-xs font-semibold text-[#315c86]">Monthly investment breakdown</p>
        <dl className="space-y-2">{item.breakdown.map(part=><div key={part.label} className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-xs"><dt>{part.label}</dt><dd className="font-semibold tabular-nums">{market.currency} {part.amount}</dd></div>)}</dl>
        <p className="mt-2 border-t border-[#CFDCE9] pt-2 text-xs leading-5 text-[#405673]">Meta ad spend is included in this monthly total.</p>
      </div>}
      <ul className="space-y-2">{item.features.slice(0,3).map(feature=><li key={feature} className="flex items-start gap-2 text-sm leading-5"><Check size={16} className="creto-package-v2-check mt-0.5 shrink-0" aria-hidden="true"/>{feature}</li>)}</ul>
      <button type="button" onClick={onToggle} aria-expanded={expanded} aria-controls={`package-details-${item.id}`} className="creto-package-v2-details flex min-h-11 w-full items-center justify-between gap-2 border-t pt-2 text-left text-sm font-semibold"><span>{expanded ? "See less" : "See more"}</span><ChevronDown size={17} className={expanded?"rotate-180":""} aria-hidden="true"/></button>
      <div id={`package-details-${item.id}`} hidden={!expanded} className="creto-package-v2-expanded rounded-lg p-3">
        <ul className="space-y-2">{item.features.slice(3).map(feature=><li key={feature} className="flex gap-2 text-sm leading-6"><Check size={15} className="creto-package-v2-check mt-1 shrink-0" aria-hidden="true"/>{feature}</li>)}</ul>
        {item.note && <p className="creto-package-v2-muted mt-3 text-xs leading-6">{item.note}</p>}
        <p className="creto-package-v2-muted mt-3 text-sm leading-6"><strong>Ideal for: </strong>{item.best}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2"><Link href={`/contact?package=${encodeURIComponent(item.name)}&market=${marketKey}`} className="creto-package-v2-action inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">Get started <ArrowUpRight size={16} aria-hidden="true"/></Link><a href="#project-estimator" onClick={onEstimate} className={`inline-flex min-h-11 items-center gap-1 rounded-full border px-3 text-xs font-semibold ${dark ? "border-white/40 text-white hover:bg-white/10" : "border-[#BBD8ED] bg-white/75 text-[#0759D6] hover:bg-[#E6F3FB]"}`}>Customise &amp; estimate <ArrowUpRight size={14} aria-hidden="true"/></a></div>
    </div>
  </article>;
}

export default function PackagesExperience() {
  const [marketKey,setMarketKey] = useState("international");
  const [expanded,setExpanded] = useState("");
  const [filter,setFilter] = useState("all");
  const [estimate,setEstimate] = useState({id:"starter-website",revision:0});
  const selectEstimate = id => setEstimate(previous => ({id,revision:previous.revision+1}));
  const market = markets[marketKey];
  const comparison = market.packages;
  const visible = comparison.filter(item=>filter==="all" || packageStyles[item.id].filter===filter);

  return (<>
    <section className="creto-package-atmosphere relative isolate overflow-hidden px-5 pb-16 pt-28 sm:px-6 sm:pt-36 sm:pb-20">
      <div className="creto-package-background" aria-hidden="true"/>
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-7xl border-b border-[#CFDCE9] pb-10">
          <p className="creto-package-kicker text-xs font-bold uppercase tracking-[.24em]">Packages &amp; pricing</p>
          <h1 className="mt-4 creto-display text-[clamp(3rem,8vw,8rem)] font-semibold leading-[.96] tracking-[-.055em]">Find the right <span className="text-[#0759D6]">package.</span></h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#405673]">Flexible packages for your business, from establishing a professional website to developing a consistent digital presence.</p>
        </div>
        <div id="choose-market" className="mt-10 scroll-mt-28 border-b border-[#CFDCE9] pb-8">
          <p className="text-xs font-semibold text-[#405673]">Choose your business location to view pricing</p>
          <div role="group" aria-label="Pricing market" className="mt-3 flex flex-wrap gap-2">
            {[{key:"nepal",title:"Nepal",currency:"NPR",detail:"For eligible Nepal-based clients"},{key:"international",title:"International",currency:"USD",detail:"For clients based outside Nepal"}].map(option=><button key={option.key} type="button" onClick={()=>{setMarketKey(option.key);setExpanded("");}} aria-pressed={marketKey===option.key} aria-label={option.title+" "+option.detail} className="creto-package-market min-h-11 rounded-full border px-5 py-2 text-sm font-semibold">{option.title} · {option.currency}</button>)}
          </div>
          <p aria-live="polite" className="mt-3 text-xs text-[#526278]">Showing {market.label} pricing · {market.currency}. Eligibility confirmed during enquiry.</p>
        </div>
        <div id="package-list" className="mt-8 scroll-mt-28">
          <div role="group" aria-label="Filter packages" className="flex flex-wrap gap-2 sm:gap-3">
            {filters.map(({id,label,icon:Icon})=><button key={id} type="button" aria-pressed={filter===id} onClick={()=>{setFilter(id);setExpanded("");}} className="creto-package-filter inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold"><Icon size={16} aria-hidden="true"/>{label}</button>)}
          </div>
          <p className="sr-only" role="status">{visible.length} packages displayed</p>
          <div data-package-filter={filter} className="creto-package-v2-grid mt-8 !grid !grid-cols-1 md:!grid-cols-2 xl:!grid-cols-3">
            {visible.map(item=><PackageCard key={item.id} item={item} market={market} marketKey={marketKey} expanded={expanded===item.id} onToggle={()=>setExpanded(expanded===item.id?"":item.id)} onEstimate={()=>selectEstimate(item.id)}/>)}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#BBD8ED] bg-white/75 px-5 py-4"><p className="text-sm font-semibold text-[#102744]">Need something tailored to your business?</p><a href="#project-estimator" onClick={()=>selectEstimate("")} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0759D6] px-4 text-sm font-semibold text-white">Build a custom estimate <ArrowUpRight size={15} aria-hidden="true"/></a></div><p className="mt-6 text-center text-xs leading-6 text-[#405673]">Final scope and quotation are confirmed after reviewing your business location and project requirements.</p>
        </div>
        <div className="creto-package-benefits mx-auto mt-10 grid max-w-5xl gap-5 border-t border-[#CFDCE9] pt-7 sm:grid-cols-3">
          {[[Zap,"Flexible scope","Start with the right package."],[ShieldCheck,"Clear agreement","Deliverables confirmed in writing."],[Layers3,"Connected services","Design, development and marketing."]].map(([Icon,title,desc])=><div key={title} className="flex items-center justify-center gap-3"><Icon size={25} className="shrink-0 text-[#0759D6]" aria-hidden="true"/><div><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-xs text-[#405673]">{desc}</p></div></div>)}
        </div>
      </div>
    </section>
    <div aria-hidden="true" className="creto-package-to-fluid"/>
      <SectionDivider variant="ribbon" />
      <section id="project-estimator" className="scroll-mt-28 bg-transparent px-5 py-12 text-[#102744] sm:px-6 sm:py-16" aria-labelledby="project-estimator-heading"><div className="mx-auto max-w-7xl"><div className="mb-7 max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#0759D6]">Interactive project planner</p><h2 id="project-estimator-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Build your project estimate.</h2><p className="mt-3 text-sm leading-7 text-[#405673]">Choose a package above or plan a custom scope. The market and published package prices stay in sync with the pricing cards. Additional requirements are confirmed in a tailored proposal.</p></div><ProjectEstimator key={estimate.revision} marketKey={marketKey} onMarketChange={next=>{setMarketKey(next);setExpanded("");}} initialPackageId={estimate.id}/></div></section>
      <SectionDivider variant="metal" />

      <section className="border-y border-[#CFDCE9] bg-transparent px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">Find the right fit</p><h2 className="mt-4 text-3xl font-semibold text-[#102744] sm:text-4xl">Compare the packages at a glance.</h2><p className="mt-4 text-sm leading-7 text-[#405673]">A quick overview of how each option supports a different part of your digital presence.</p></div>
          <div tabIndex={0} role="region" aria-label="Package comparison table" className="mt-9 overflow-x-auto rounded-2xl border border-[#CFDCE9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0759D6]">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <caption className="sr-only">Package comparison for {market.label}</caption><thead className="bg-white/75"><tr><th scope="col" className="p-4 font-semibold text-[#102744]">Package</th>{comparison.map(p=><th scope="col" key={p.id} className="p-4 font-semibold text-[#102744]">{p.name}</th>)}</tr></thead>
              <tbody className="divide-y divide-white/10 bg-[#FCFAF6]">
                <tr><th scope="row" className="p-4 font-medium text-[#405673]">Price</th>{comparison.map(p=><td key={p.id} className="p-4 font-semibold text-[#0759D6]">{market.currency} {p.price}</td>)}</tr>
                <tr><th scope="row" className="p-4 font-medium text-[#405673]">Meta ad budget</th>{comparison.map(p=><td key={p.id} className="p-4 text-[#405673]">{p.breakdown ? market.currency+" "+p.breakdown[1].amount+" included" : "Not included"}</td>)}</tr>
                <tr><th scope="row" className="p-4 font-medium text-[#405673]">Billing</th>{comparison.map(p=><td key={p.id} className="p-4 text-[#405673]">{p.unit}</td>)}</tr>
                <tr><th scope="row" className="p-4 font-medium text-[#405673]">Main focus</th>{comparison.map(p=><td key={p.id} className="p-4 text-[#405673]">{p.category}</td>)}</tr>
                <tr><th scope="row" className="p-4 font-medium text-[#405673]">Best for</th>{comparison.map(p=><td key={p.id} className="max-w-[190px] p-4 text-xs leading-6 text-[#405673]">{p.best}</td>)}</tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#405673]">Scroll horizontally to compare all five packages on smaller screens.</p>
        </div>
      </section>
      <SectionDivider variant="particles" />
      <section className="bg-transparent px-6 py-16 text-[#102744] sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">Why work with Creto</p><h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">Good work. Clear communication. A partner invested in your next step.</h2><p className="mt-5 text-sm leading-7 text-[#405673]">We bring design, development and creative services together, with a focus on the outcomes that matter to your business.</p><Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0759D6] hover:text-[#0878E8]">Get to know Creto Studio <ArrowUpRight size={16}/></Link></div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[{icon:MonitorSmartphone,title:"Designed for real use",text:"Responsive experiences that work across devices and make it easier for customers to engage."},{icon:Zap,title:"Practical delivery",text:"A defined scope, clear deliverables and a process that keeps the project moving."},{icon:Sparkles,title:"Creative thinking",text:"Visual direction and content shaped to communicate your brand with consistency."},{icon:MapPin,title:"A collaborative partner",text:"Direct communication to understand your context, priorities and requirements."}].map(({icon:Icon,title,text})=><div key={title} className="rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] p-6"><Icon size={22} className="text-[#0759D6]"/><h3 className="mt-4 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#405673]">{text}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="metal" />

      <section className="bg-transparent px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">A straightforward process</p><h2 className="mt-4 text-3xl font-semibold text-[#102744] sm:text-4xl">From first conversation to launch.</h2></div>
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {[["01","Choose your direction","Explore the packages and identify the service that fits your goals."],["02","Tell us about your business","Share your location, project requirements and the outcomes you have in mind."],["03","Confirm the proposal","We review the scope, confirm the applicable regional pricing and outline next steps."],["04","Create and grow","Once approved, we begin the agreed work and keep you updated as it progresses."]].map(([n,title,text])=><div key={n} className="border-t border-[#248FEA]/50 pt-5"><p className="text-sm font-bold tracking-[.18em] text-[#0759D6]">{n}</p><h3 className="mt-4 text-lg font-semibold text-[#102744]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#405673]">{text}</p></div>)}
          </div>
        </div>
      </section>
      <SectionDivider variant="ribbon" />
      <section className="border-y border-[#CFDCE9] bg-transparent px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">Good to know</p><h2 className="mt-4 text-3xl font-semibold text-[#102744] sm:text-4xl">A clear scope makes a better project.</h2><p className="mt-5 text-sm leading-7 text-[#405673]">Before work begins, we confirm the deliverables, timeline, payment schedule and any project-specific requirements in writing.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Website packages are one-time project fees; monthly marketing packages are billed in advance.","Domain registration, hosting and third-party subscriptions are excluded unless specifically quoted.","Nepal Social Media Management includes NPR 20,000 in Meta ad spend. International Social Media Management and Digital Growth exclude paid advertising unless separately agreed.","Clients provide required brand assets, content and video footage unless otherwise agreed.","Included revisions and monthly deliverables are limited to the package scope.","Additional features, requests or out-of-scope work are quoted separately."].map((text,i)=><div key={i} className="flex gap-3 rounded-xl border border-[#CFDCE9] bg-white/75 p-4 text-sm leading-6 text-[#405673]"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#0759D6]"/>{text}</div>)}
          </div>
        </div>
      </section>

      <SectionDivider variant="particles" />

      <section className="bg-transparent px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">Frequently asked questions</p><h2 className="mt-4 text-3xl font-semibold text-[#102744] sm:text-4xl">A few things you may be wondering.</h2></div><div className="mt-9 space-y-3">{faqs.map(([q,a],i)=><details key={q} className="group rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] p-5 open:border-[#258FEA]/40"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#102744]"><span className="flex items-center gap-3"><CircleHelp size={17} className="shrink-0 text-[#0759D6]"/>{q}</span><ChevronDown size={18} className="shrink-0 text-[#405673] transition group-open:rotate-180"/></summary><p className="mt-4 pl-8 text-sm leading-7 text-[#405673]">{a}</p></details>)}</div></div>
      </section>
      <SectionDivider variant="metal" />
      <section className="border-y border-[#258FEA]/20 bg-transparent px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#0759D6]">Regional pricing policy</p><h2 className="mt-4 text-3xl font-semibold text-[#102744] sm:text-4xl">Clear regional pricing. Confirmed before you commit.</h2><p className="mt-5 text-sm leading-7 text-[#405673]">Creto Studio offers region-based service packages. Nepal pricing is exclusively intended for eligible Nepal-based clients. International pricing applies to clients based outside Nepal. Final pricing is confirmed according to the client&apos;s business location and project requirements.</p></div>
          <div className="rounded-3xl border border-[#CFDCE9] bg-white/75 p-7 sm:p-9"><div className="flex items-start gap-4"><div className="rounded-xl bg-[#0878E8]/20 p-3 text-[#0759D6]"><MapPin size={22}/></div><div><h3 className="text-lg font-semibold text-[#102744]">We confirm your business location during enquiry.</h3><p className="mt-3 text-sm leading-7 text-[#405673]">Selecting a market helps you view the relevant price list, but it does not automatically determine eligibility. Our team confirms your business location and project details before issuing a final quotation.</p></div></div><p className="mt-6 border-t border-[#CFDCE9] pt-5 text-xs leading-6 text-[#405673]">The applicable market is based on your business location, not simply the currency or market option selected on this page.</p></div>
        </div>
      </section>

      <SectionDivider variant="ribbon" />

      <section className="relative overflow-hidden bg-gradient-to-r from-[#0648B2] via-[#0759D6] to-[#0878E8] px-6 py-16 text-white sm:py-20">
        <div aria-hidden="true" className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/15"/>
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-blue-100">Your next step starts here</p><h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Have a project in mind?</h2><p className="mt-4 text-sm leading-7 text-blue-50/85">Tell us what you want to build, improve or grow. We’ll help you choose the right package or shape a solution around your business.</p></div>
          <Link href="/contact?source=packages" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0759D6] transition hover:-translate-y-0.5 hover:shadow-xl">Talk to our team <ArrowUpRight size={17}/></Link>
        </div>
      </section>
    </>
  );
}
