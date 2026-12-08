import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import MarketingFooter from "@/components/MarketingFooter";
import SectionDivider from "@/components/SectionDivider";
import { policyContent, policyLinks } from "@/lib/policies";
import { pageMetadata } from "@/lib/siteMetadata";

export function generateStaticParams() {
  return Object.keys(policyContent).map(slug => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (!Object.hasOwn(policyContent, slug)) return { title: "Policy not found", robots: { index: false, follow: false } };
  const p = policyContent[slug];
  return pageMetadata({ title: p.title, description: p.description, path: "/policies/" + slug });
}
export default async function PolicyPage({ params }) {
  const { slug } = await params;
  if (!Object.hasOwn(policyContent, slug)) notFound();
  const policy = policyContent[slug];
  return <div className="min-h-screen creto-fluid-page">
    <Navbar />
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-5xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#405673]"><Link href="/" className="text-[#0759D6] hover:underline">Home</Link><span aria-hidden="true"> / </span><span aria-current="page">{policy.title}</span></nav>
      <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#0759D6]">Creto Studio · Business policies</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#102744] sm:text-5xl">{policy.title}</h1>
      <p className="mt-4 text-base leading-7 text-[#405673]">{policy.description}</p>
      <p className="mt-3 text-xs text-[#526278]">Last updated: 8 December 2026</p>
      <div className="mt-9 rounded-3xl border border-[#CFDCE9] bg-white/85 p-6 shadow-sm sm:p-10">
        {policy.sections.map(([title, body], index) => <section key={title} className={index ? "mt-7 border-t border-[#CFDCE9] pt-7" : ""}>
          <h2 className="text-xl font-semibold text-[#102744]">{title}</h2>
          <p className="mt-3 text-sm leading-7 text-[#405673] sm:text-base">{body}</p>
        </section>)}
        <p className="mt-8"><a href="mailto:info@cretostudio.com" className="font-semibold text-[#0759D6] underline">Contact Creto Studio</a></p>
      </div>
      <nav aria-label="Related policies" className="mt-8 flex flex-wrap gap-3">
        {policyLinks.filter(item => item.href !== "/policies/" + slug).map(item => <Link key={item.href} href={item.href} className="rounded-lg border border-[#CFDCE9] bg-white/75 px-4 py-3 text-sm font-semibold text-[#0759D6] hover:underline">{item.label}</Link>)}
      </nav>
    </main>
    <SectionDivider variant="metal" />
    <MarketingFooter />
  </div>;
}
