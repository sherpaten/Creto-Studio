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

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["Services", "/services"],
      ["Packages & pricing", "/packages"],
      ["Projects", "/projects"],
      ["Portfolio", "/portfolio"],
    ],
  },
  {
    title: "Studio",
    links: [
      ["About Creto", "/about"],
      ["Creto Insights", "/resources/insights"],
      ["Contact", "/contact"],
      ["Project estimator", "/packages#project-estimator"],
    ],
  },
];

export default function MarketingFooter() {
  return (
    <footer className="creto-finish-footer border-t border-[#B4CFE4] bg-[#E9F2FA] text-[#102744]">
      <GlassWave footer />
      <div className="relative mx-auto grid max-w-7xl gap-2 px-4 py-3 sm:px-6 md:grid-cols-[1.1fr_1.4fr] md:gap-6 md:py-3 lg:px-8">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-1 md:justify-start md:gap-3">
            <Link href="/" aria-label="Creto Studio home" className="inline-flex shrink-0 items-center rounded p-1">
              <Image src="/logo.png" alt="Creto Studio" width={144} height={96} sizes="60px" className="h-8 w-auto mix-blend-multiply"/>
            </Link>
            <div className="flex flex-wrap items-center gap-1" aria-label="Creto social media">
              {socials.map(({ name, href, Icon }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Creto Studio on ${name}`} title={name} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B4CFE4] bg-white/65 text-[#0750B8] transition-colors hover:border-[#0759D6] hover:bg-[#0759D6] hover:text-white">
                  {Icon ? <Icon size={17} strokeWidth={2} aria-hidden="true"/> : (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 15.2 6.1 22H3l7.3-8.4L2.5 2h6.4l4.5 6.2L18.9 2Zm-1.1 18h1.7L8.1 3.9H6.3L17.8 20Z"/>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>
          <p className="mt-1 text-sm leading-5 text-[#405673]">Your vision, our innovation.</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0 text-sm">
            <a href="https://wa.me/9779747457986" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-[#0750B8] hover:underline">Let's talk <ArrowUpRight size={14} aria-hidden="true"/></a>
            <a href="mailto:info@cretostudio.com" className="inline-flex min-h-10 min-w-0 items-center gap-1.5 break-words text-[#405673] hover:text-[#0750B8]"><Mail size={14} className="shrink-0" aria-hidden="true"/>info@cretostudio.com</a>
          </div>
        </div>
        <nav aria-label="Footer navigation" className="grid min-w-0 grid-cols-2 gap-x-4 sm:gap-x-6">
          {footerGroups.map(group => (
            <div key={group.title} className="min-w-0">
              <h2 className="text-xs font-semibold uppercase tracking-[.14em] text-[#102744]">{group.title}</h2>
              <ul className="text-sm text-[#405673]">
                {group.links.map(([label, href]) => <li key={href}><Link href={href} className="flex min-h-8 items-center py-0.5 leading-5 transition-colors hover:text-[#0750B8] hover:underline underline-offset-4">{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="relative border-t border-[#B4CFE4]/70">
        <div className="mx-auto max-w-7xl px-4 py-0 sm:px-6 lg:px-8">
          <nav aria-label="Business policies" className="grid grid-cols-2 gap-x-3 text-xs text-[#304A68] sm:flex sm:flex-wrap sm:items-center sm:gap-x-5">
            {policyLinks.map(item => <Link key={item.href} href={item.href} className="inline-flex min-h-10 items-center hover:text-[#0750B8] hover:underline">{item.label}</Link>)}
            <CookieSettingsButton/>
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0 border-t border-[#B4CFE4]/50 py-1.5 text-xs text-[#405673]">
            <span>© {new Date().getFullYear()} Creto Studio.</span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden="true"/>Made in Nepal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
