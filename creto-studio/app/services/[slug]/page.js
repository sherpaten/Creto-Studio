import SectionDivider from "@/components/SectionDivider";
import ContentGuide from "@/components/ContentGuide";
import { pageMetadata } from "@/lib/siteMetadata";
import { serviceContent as content } from "../service-content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageIntro from "@/components/PageIntro";
import MarketingFooter from "@/components/MarketingFooter";



export function generateStaticParams(){return Object.keys(content).map(slug=>({slug}));}
export async function generateMetadata({params}){const {slug}=await params;const item=Object.hasOwn(content,slug)?content[slug]:null;return item ? pageMetadata({ title: item.title, description: item.desc, path: `/services/${slug}` }) : { title: "Service not found", robots: { index: false, follow: false } };}
export default async function ServiceDetailPage({params}){const {slug}=await params;const item=content[slug];if(!Object.hasOwn(content,slug)||!item)notFound();return <div className="min-h-screen bg-[#030B1C]"><Navbar/><PageIntro eyebrow="CRETO STUDIO · OUR SERVICES" title={item.title} accent={item.accent} description={item.desc}/><SectionDivider variant="particles" />
        <main><div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[.85fr_1.15fr] lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#67C5FF]">What we deliver</p><h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">{item.intro}</h2><p className="mt-5 text-sm leading-8 text-slate-400">Every project starts with understanding your goals, your customers and the practical needs of your business. We shape the scope around what will make the biggest difference.</p><Link href="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#80CEFF] hover:text-white"><ArrowLeft size={16}/> All services</Link></div><div className="rounded-3xl border border-white/10 bg-[#102B4F] p-7 sm:p-10"><h3 className="text-xl font-bold text-white">How we can help</h3><ul className="mt-7 grid gap-5 sm:grid-cols-2">{item.items.map(x=><li key={x} className="flex gap-3 text-sm leading-6 text-slate-300"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#58BFFF]"/>{x}</li>)}</ul><div className="mt-10 border-t border-white/10 pt-7"><p className="text-sm text-blue-100/65">Have a project in mind?</p><Link href="/contact" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0759D6] px-6 py-3 text-sm font-bold text-white hover:bg-[#0878E8]">Talk to our team <ArrowUpRight size={16}/></Link></div></div></div><SectionDivider variant="particles" />
        <ContentGuide page={slug}/></main><SectionDivider variant="metal" />
        <MarketingFooter/></div>}
