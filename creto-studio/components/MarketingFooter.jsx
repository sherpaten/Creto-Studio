import Link from "next/link";
import Image from "next/image";
import GlassWave from "./GlassWave";
import { CookieSettingsButton } from "./CookieConsent";
import { policyLinks } from "@/lib/policies";
import { ArrowUpRight, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

const socials = [
  { name: "Facebook", href: "https://www.facebook.com/share/1HnbfpAnRc/", Icon: Facebook },
  { name: "Instagram", href: "https://www.instagram.com/creto421?rpxt=MWxkandzenQ5N3pjNw==", Icon: Instagram },
  { name: "X", href: "https://x.com/Cretostudi5iyb", Icon: null },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/creto-studio/posts/?viewAsMember=true", Icon: Linkedin },
];

const serviceLinks = [
  ["Web Development", "/services/web-development"],
  ["E-commerce Development", "/services/ecommerce"],
  ["Mobile App Development", "/services/mobile-app-development"],
  ["UI/UX Design", "/services/ui-ux-design"],
  ["AI & Software Solutions", "/services/ai-software"],
  ["SEO & Digital Marketing", "/services/digital-marketing"],
  ["Social Media Management", "/services/social-media-management"],
];

export default function MarketingFooter() {
  return (
    <footer className="creto-finish-footer border-t border-[#294564] bg-[#030B1C] text-[#F5F8FC]">
      <GlassWave footer />
      <div className="relative mx-auto grid max-w-7xl gap-6 px-6 py-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/">
            <Image src="/logo.png" alt="Creto Studio" width={144} height={96} sizes="144px" className="mb-3 h-10 w-auto rounded bg-white p-1" />
          </Link>
          <p className="max-w-sm text-sm leading-6 text-[#B7CAE4]">
            Your vision, our innovation. Strategy, design, development and digital growth, built around your business.
          </p>
          <a href="https://wa.me/9779747457986" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#0759D6] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0878E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#67C5FF]">
            Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <div className="mt-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-[#F5F8FC]">Follow Creto</p>
            <div className="flex items-center gap-3">
              {socials.map(({ name, href, Icon }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Creto Studio on ${name}`} title={name} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#375573] bg-[#102B4F] text-[#B7CAE4] transition hover:-translate-y-0.5 hover:border-[#67C5FF] hover:bg-[#0759D6] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#67C5FF]">
                  {Icon ? <Icon size={19} strokeWidth={2} aria-hidden="true" /> : (
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
                      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 15.2 6.1 22H3l7.3-8.4L2.5 2h6.4l4.5 6.2L18.9 2Zm-1.1 18h1.7L8.1 3.9H6.3L17.8 20Z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#F5F8FC]">Explore</h3>
          <div className="grid gap-2 text-sm text-[#B7CAE4]">
            <Link href="/about" className="hover:text-[#8BD8FF]">About us & our team</Link>
            <Link href="/services" className="transition-colors hover:text-[#8BD8FF]">Services</Link>
            <Link href="/packages" className="transition-colors hover:text-[#8BD8FF]">Packages & pricing</Link>
            <Link href="/projects" className="transition-colors hover:text-[#8BD8FF]">Projects</Link>
            <Link href="/portfolio" className="transition-colors hover:text-[#8BD8FF]">Business portfolio</Link>
            <Link href="/#process" className="transition-colors hover:text-[#8BD8FF]">Our process</Link>
            <Link href="/estimate" className="transition-colors hover:text-[#8BD8FF]">Project estimator</Link>
            <Link href="/resources/case-studies" className="transition-colors hover:text-[#8BD8FF]">Case studies</Link>
            <Link href="/resources/industries" className="transition-colors hover:text-[#8BD8FF]">Industry solutions</Link>
            <Link href="/resources/insights" className="transition-colors hover:text-[#8BD8FF]">Creto Insights</Link>
            <Link href="/about#team" className="transition-colors hover:text-[#8BD8FF]">Meet the team</Link>
            <Link href="/contact" className="transition-colors hover:text-[#8BD8FF]">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#F5F8FC]">Services</h3>
          <div className="grid gap-2 text-sm text-[#B7CAE4]">
            {serviceLinks.map(([label, href]) => (
              <Link key={href} href={href} className="transition-colors hover:text-[#8BD8FF]">{label}</Link>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-[#294564]">
        <nav aria-label="Business policies" className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-1 px-6 py-3 text-xs text-[#D5E6F5] lg:px-8">
          {policyLinks.map(item => <Link key={item.href} href={item.href} className="inline-flex min-h-10 items-center hover:text-[#8BD8FF] hover:underline">{item.label}</Link>)}
          <CookieSettingsButton />
        </nav>
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-3 text-xs text-[#B7CAE4] sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© {new Date().getFullYear()} Creto Studio. All rights reserved.</span>
          <span className="inline-flex items-center gap-2">
            <MapPin size={13} aria-hidden="true" /> Made with care in Nepal <span>·</span>
            <Mail size={13} aria-hidden="true" /> info@cretostudio.com
          </span>
        </div>
      </div>
    </footer>
  );
}
