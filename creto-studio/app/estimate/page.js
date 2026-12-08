import Link from "next/link";
import Navbar from "@/components/Navbar";
import MarketingFooter from "@/components/MarketingFooter";
import ProjectEstimator from "@/components/ProjectEstimator";
import SectionDivider from "@/components/SectionDivider";
import { pageMetadata } from "@/lib/siteMetadata";
export const metadata = pageMetadata({title:"Project Cost Estimator",description:"Plan your website, app, software or marketing project using Creto Studio’s published package prices and request a tailored quote.",path:"/estimate"});
export default function EstimatePage(){return <div className="min-h-screen creto-fluid-page"><Navbar/><main id="main-content" tabIndex={-1} className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36"><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#0759D6]">Creto Studio · Project planner</p><h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">Plan your next digital project.</h1><p className="mb-9 mt-5 max-w-2xl text-base leading-7 text-[#405673]">Explore our existing package prices or build a short brief for a custom proposal. You can review everything before submitting your enquiry.</p><ProjectEstimator/><p className="mt-6 text-sm text-[#405673]">Prefer to compare all packages? <Link href="/packages" className="font-semibold text-[#0759D6] underline">See packages and pricing.</Link></p></main><SectionDivider variant="ribbon"/><MarketingFooter/></div>}
