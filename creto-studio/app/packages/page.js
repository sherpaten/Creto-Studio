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
    <div className="min-h-screen bg-[#030B1C]">
      <Navbar />
      <main>
        <PackagesExperience />
      <ContentGuide page="packages"/></main>
      <MarketingFooter />
    </div>
  );
}
