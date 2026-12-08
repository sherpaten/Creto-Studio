import Link from "next/link";
import SectionDivider from "@/components/SectionDivider";
import ContentGuide from "@/components/ContentGuide";
import { pageMetadata } from "@/lib/siteMetadata";
import Navbar from "@/components/Navbar";
import MarketingFooter from "@/components/MarketingFooter";
import PackagesExperience from "@/components/PackagesExperience";

export const metadata = pageMetadata({
  "title": "Packages & Pricing",
  "description": "Explore website, social media, video content and digital growth packages, with regional pricing for Nepal and international clients.",
  "path": "/packages"
});

export default function PackagesPage() {
  return (
    <div className="min-h-screen creto-fluid-page">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <PackagesExperience />
        <div className="mx-auto max-w-7xl px-6 py-8"><div className="creto-enquiry-panel flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#CFDCE9] bg-[#FCFAF6] p-6 sm:flex-row sm:items-center"><div><h2 className="text-2xl font-semibold">Not sure which package fits?</h2><p className="mt-2 text-sm leading-7 text-[#405673]">Use the project estimator to select a starting scope and prepare your brief.</p></div><Link href="/estimate" className="inline-flex min-h-12 items-center rounded-full bg-[#0759D6] px-5 text-sm font-semibold text-white">Plan your project</Link></div></div>
      <SectionDivider variant="particles" />
        <ContentGuide page="packages"/></main>
      <SectionDivider variant="metal" />
        <MarketingFooter />
    </div>
  );
}
