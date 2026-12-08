"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { markets } from "@/lib/packages";
import { serviceOptions, packageServices, timelines, budgets, needs, trackLeadEvent } from "@/lib/leadOptions";

const control = "mt-2 min-h-12 w-full rounded-xl border border-[#CFDCE9] bg-[#FCFAF6] px-3 py-2 text-sm text-[#102744]";
export default function ProjectEstimator({ marketKey, onMarketChange, initialPackageId = "starter-website" } = {}) {
  const router = useRouter();
  const [localMarket, setLocalMarket] = useState("nepal");
  const market = marketKey || localMarket;
  const setMarket = onMarketChange || setLocalMarket;
  const [service, setService] = useState(() => packageServices[initialPackageId] || "web-development");
  const [packageId, setPackageId] = useState(initialPackageId);
  const [timeline, setTimeline] = useState(timelines[3]);
  const [budget, setBudget] = useState(budgets[0]);
  const [features, setFeatures] = useState([]);
  const region = markets[market];
  const choices = region.packages.filter(p => packageServices[p.id] === service);
  const selected = choices.find(p => p.id === packageId);
  function changeService(next) {
    setService(next);
    setPackageId(region.packages.find(p => packageServices[p.id] === next)?.id || "");
  }
  function proceed(event) {
    event.preventDefault();
    const params = new URLSearchParams({ source: "estimator", service, market, timeline, budget });
    if (selected) params.set("package", selected.name);
    features.forEach(feature => params.append("need", feature));
    trackLeadEvent("project_estimate_continue");
    router.push("/contact?" + params.toString() + "#project-enquiry");
  }
  return <form onSubmit={proceed} className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
    <div className="rounded-3xl border border-[#CFDCE9] bg-white/85 p-5 sm:p-8">
      <h3 className="text-2xl font-semibold text-[#102744]">Tell us what you need</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Business market<select className={control} value={market} onChange={e=>setMarket(e.target.value)}><option value="nepal">Nepal</option><option value="international">International</option></select></label>
        <label className="text-sm font-semibold">Service<select className={control} value={service} onChange={e=>changeService(e.target.value)}>{Object.entries(serviceOptions).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
        <label className="text-sm font-semibold sm:col-span-2">Starting scope<select className={control} value={selected?.id || ""} onChange={e=>setPackageId(e.target.value)}>{choices.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}<option value="">Custom project / request a quote</option></select></label>
        <label className="text-sm font-semibold">Timeline<select className={control} value={timeline} onChange={e=>setTimeline(e.target.value)}>{timelines.map(t=><option key={t}>{t}</option>)}</select></label>
        <label className="text-sm font-semibold">Budget preference<select className={control} value={budget} onChange={e=>setBudget(e.target.value)}>{budgets.map(t=><option key={t}>{t}</option>)}</select></label>
      </div>
      <fieldset className="mt-7"><legend className="font-semibold">Additional requirements (optional)</legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{needs.map(need=><label key={need} className="flex min-h-11 items-center gap-3 rounded-xl border border-[#CFDCE9] px-3 py-2 text-sm text-[#405673]"><input type="checkbox" className="h-4 w-4 accent-[#0759D6]" checked={features.includes(need)} onChange={e=>setFeatures(old=>e.target.checked?[...old,need]:old.filter(n=>n!==need))}/>{need}</label>)}</div></fieldset>
    </div>
    <div className="creto-enquiry-panel rounded-3xl border border-[#CFDCE9] bg-[#FCFAF6] p-5 sm:p-8" aria-live="polite">
      <p className="text-xs font-semibold uppercase tracking-[.17em] text-[#0759D6]">Indicative project summary</p>
      <h3 className="mt-4 text-3xl font-semibold text-[#102744]">{selected?.name || "Custom quote"}</h3>
      {selected ? <><p className="mt-4 text-4xl font-bold text-[#0759D6]">{region.currency} {selected.price}</p><p className="mt-1 text-sm text-[#405673]">{selected.unit} · Published package price</p>{selected.breakdown && <dl className="mt-4 space-y-2 rounded-xl border border-[#CFDCE9] bg-white/75 p-3 text-xs text-[#405673]">{selected.breakdown.map(part=><div key={part.label} className="flex flex-wrap justify-between gap-2"><dt>{part.label}</dt><dd className="font-semibold">{region.currency} {part.amount}</dd></div>)}</dl>}<ul className="mt-6 space-y-2 text-sm text-[#405673]">{selected.features.map(f=><li key={f}>• {f}</li>)}</ul>{selected.note && <p className="mt-4 text-sm leading-6 text-[#405673]">{selected.note}</p>}</> : <p className="mt-4 text-sm leading-7 text-[#405673]">We will review your scope and provide a tailored written proposal. Custom requirements are priced individually.</p>}
      {features.length>0 && <p className="mt-5 rounded-xl border border-[#CFDCE9] p-3 text-sm text-[#405673]">Additional requirements: {features.join(", ")}. These are requests, not included upgrades; pricing and scope must be confirmed.</p>}
      <p className="mt-6 text-xs leading-6 text-[#405673]">This is not a binding quote or an order. Taxes, external costs, eligibility, scope and delivery are confirmed in your proposal. No payment is collected here.</p>
      <button type="submit" className="mt-5 min-h-12 w-full rounded-full bg-[#0759D6] px-5 py-3 text-sm font-semibold text-white">Continue to project enquiry</button>
    </div>
  </form>;
}
