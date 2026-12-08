import SectionDivider from "@/components/SectionDivider";
import ContentGuide from "@/components/ContentGuide";
import { pageMetadata } from "@/lib/siteMetadata";
import Navbar from "@/components/Navbar";
import PageIntro from "@/components/PageIntro";
import Contact from "@/components/Contact";
import MarketingFooter from "@/components/MarketingFooter";
export const metadata = pageMetadata({
  "title": "Contact Us",
  "description": "Discuss your website, mobile app, e-commerce, software or digital marketing project with Creto Studio.",
  "path": "/contact"
});
export default function ContactPage() {
  return <div className="min-h-screen creto-fluid-page"><Navbar/><main id="main-content" tabIndex={-1}><PageIntro eyebrow="LET'S BUILD SOMETHING USEFUL" title="Have an idea?" accent="Let's talk." description="Tell us what you're planning, what you want to improve or where you need a hand. We'll help you work out a sensible next step."/><SectionDivider variant="ribbon" />
        <Contact/><SectionDivider variant="particles" />
        <ContentGuide page="contact"/></main><SectionDivider variant="metal" />
        <MarketingFooter/></div>;
}