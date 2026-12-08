"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Music, Music2, ChevronDown, ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";
import GlassWave from "./GlassWave";
import { useSound } from "./SoundProvider";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", id: "services", children: [
    { label: "All services", href: "/services", description: "Design, development and digital growth" },
    { label: "Industry solutions", href: "/resources/industries", description: "Solutions for your business sector" },
    { label: "Packages & pricing", href: "/packages", description: "Compare our published packages" },
  ] },
  { label: "Our Work", id: "work", children: [
    { label: "Projects & demos", href: "/projects", description: "Websites, product demos and concepts" },
    { label: "Portfolio", href: "/portfolio", description: "Studio capabilities and selected work" },
    { label: "Case studies", href: "/resources/case-studies", description: "Project challenges, scope and evidence" },
  ] },
  { label: "Studio", id: "studio", children: [
    { label: "About us", href: "/about", description: "Meet Creto Studio" },
    { label: "Creto Insights", href: "/resources/insights", description: "Practical guides for your business" },
  ] },
  { label: "Project estimator", href: "/estimate" },
];

function matches(pathname, href) {
  return pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [desktopGroup, setDesktopGroup] = useState(null);
  const [mobileGroup, setMobileGroup] = useState(null);
  const menuButton = useRef(null);
  const drawer = useRef(null);
  const desktopNav = useRef(null);
  const pathname = usePathname();
  const { musicMuted, toggleMusic } = useSound();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!desktopGroup) return;
    const onPointerDown = event => {
      if (!desktopNav.current?.contains(event.target)) setDesktopGroup(null);
    };
    const onKeyDown = event => {
      if (event.key === "Escape") {
        setDesktopGroup(null);
        desktopNav.current?.querySelector('[data-group-trigger="' + desktopGroup + '"]')?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [desktopGroup]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trigger = menuButton.current;
    const panel = drawer.current;
    const focusables = () => Array.from(panel?.querySelectorAll("a[href], button:not([disabled]), [tabindex='0']") || []).filter(element => element.getClientRects().length > 0);
    focusables()[0]?.focus();
    const onKeyDown = event => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab") {
        const elements = focusables();
        const first = elements[0], last = elements.at(-1);
        if (!first) return;
        if (event.shiftKey && (document.activeElement === first || !panel?.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && (document.activeElement === last || !panel?.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
      }
    };
    const desktopMedia = window.matchMedia("(min-width: 1280px)");
    const onResize = event => { if (event.matches) setOpen(false); };
    desktopMedia.addEventListener("change", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktopMedia.removeEventListener("change", onResize);
      window.removeEventListener("keydown", onKeyDown);
      if (trigger?.getClientRects().length) trigger.focus();
    };
  }, [open]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Close navigation when the external route changes.
    setOpen(false);
    setDesktopGroup(null);
  }, [pathname]);

  const closeMenus = () => { setDesktopGroup(null); setOpen(false); };
  const openMobile = () => {
    setDesktopGroup(null);
    setMobileGroup(navigation.find(item => item.children?.some(child => matches(pathname, child.href)))?.id || null);
    setOpen(true);
  };
  const linkColor = active => active ? "text-[#0759D6]" : "text-[#26354A] hover:text-[#0759D6]";

  return (
    <>
      <header data-creto-navbar className={`fixed inset-x-0 top-0 z-[70] border-b border-[#E5DED3] bg-[#FCFAF6] transition-shadow ${scrolled && !open ? "shadow-[0_10px_35px_rgba(5,11,24,.10)]" : ""}`}>
        <GlassWave />
        <nav aria-label="Main navigation" className="relative mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
          <Link href="/" aria-label="Creto Studio home" onClick={closeMenus} className="shrink-0">
            <Image src="/logo.png" alt="Creto Studio" width={144} height={96} priority sizes="144px" className="h-12 w-auto object-contain mix-blend-multiply" />
          </Link>
          <div ref={desktopNav} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setDesktopGroup(null); }} className="hidden items-center gap-5 xl:flex">
            {navigation.map(item => {
              if (!item.children) {
                const active = matches(pathname, item.href);
                return <Link key={item.href} href={item.href} onClick={closeMenus} aria-current={pathname === item.href ? "page" : undefined} className={`inline-flex min-h-11 items-center whitespace-nowrap text-[14px] font-bold transition-colors ${linkColor(active)} ${item.href === "/estimate" ? "rounded-full border border-[#BBD8ED] bg-white/65 px-4" : ""}`}>{item.label}</Link>;
              }
              const expanded = desktopGroup === item.id;
              const active = item.children.some(child => matches(pathname, child.href));
              return <div key={item.id} className="relative">
                <button type="button" data-group-trigger={item.id} aria-expanded={expanded} aria-controls={"creto-desktop-" + item.id} onClick={() => setDesktopGroup(expanded ? null : item.id)} className={`inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-[14px] font-bold transition-colors ${linkColor(active || expanded)}`}>
                  {item.label}<ChevronDown size={15} aria-hidden="true" className={`transition-transform motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}/>
                </button>
                <div id={"creto-desktop-" + item.id} hidden={!expanded} className="absolute left-1/2 top-full z-10 w-64 -translate-x-1/2 pt-2">
                  <div className="rounded-2xl border border-[#BBD8ED] bg-[#FCFAF6]/95 p-2 shadow-[0_18px_45px_rgba(16,39,68,.14)] backdrop-blur-xl">
                    {item.children.map(child => <Link key={child.href} href={child.href} onClick={closeMenus} aria-current={pathname === child.href ? "page" : undefined} className={`block rounded-xl px-3 py-3 transition-colors hover:bg-[#E6F3FB] ${matches(pathname,child.href) ? "bg-[#E6F3FB]" : ""}`}><span className="flex items-center justify-between gap-2 text-sm font-semibold text-[#0759D6]">{child.label}<ArrowUpRight size={14} aria-hidden="true"/></span><span className="mt-1 block text-xs leading-5 text-[#405673]">{child.description}</span></Link>)}
                  </div>
                </div>
              </div>;
            })}
          </div>
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <button type="button" onClick={toggleMusic} aria-label={musicMuted ? "Play background music" : "Pause background music"} className="inline-flex h-11 w-10 items-center justify-center text-[#26354A] transition hover:text-[#0759D6]">
              {musicMuted ? <Music2 size={19} /> : <Music size={19} />}
            </button>
            <MagneticButton>
              <Link href="/contact" onClick={closeMenus} className="hidden rounded-full border border-[#3AB8FF]/30 bg-gradient-to-r from-[#0759D6] to-[#0878E8] px-6 py-3 text-[15px] font-bold text-white shadow-[0_8px_28px_rgba(7,89,214,.28)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(32,185,255,.25)] lg:inline-flex">
                Start a project <span className="ml-2" aria-hidden="true">↗</span>
              </Link>
            </MagneticButton>
            <button type="button" ref={menuButton} onClick={openMobile} aria-label="Open navigation" aria-expanded={open} aria-controls="creto-mobile-navigation" className="flex h-11 w-11 items-center justify-center rounded-lg text-[#17243A] xl:hidden">
              <Menu size={25} />
            </button>
          </div>
        </nav>
      </header>
      {open && typeof document !== "undefined" && createPortal(
        <div ref={drawer} id="creto-mobile-navigation" role="dialog" aria-modal="true" aria-label="Mobile navigation" className="fixed inset-0 flex h-[100dvh] w-screen flex-col overflow-y-auto bg-[#FCFAF6] px-6 pb-8 pt-5 text-[#17243A] sm:px-8 xl:hidden" style={{ zIndex:2147483647, backgroundColor:"#FCFAF6", colorScheme:"light", opacity:1, isolation:"isolate", pointerEvents:"auto", overscrollBehavior:"contain" }}>
          <div className="flex h-[68px] min-h-[68px] shrink-0 items-center justify-between border-b border-[#E5DED3] pb-4">
            <Image src="/logo.png" alt="Creto Studio" width={144} height={96} priority sizes="144px" className="h-11 w-auto object-contain mix-blend-multiply"/>
            <button type="button" onClick={closeMenus} aria-label="Close navigation" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DCD5CA] bg-[#FCFAF6] text-[#17243A] hover:text-[#0759D6]"><X size={22}/></button>
          </div>
          <nav aria-label="Mobile page links" className="flex flex-1 flex-col gap-2 py-6">
            {navigation.map(item => {
              if (!item.children) return <Link key={item.href} href={item.href} onClick={closeMenus} aria-current={pathname === item.href ? "page" : undefined} className={`flex min-h-12 items-center justify-between rounded-xl px-3 py-3 text-lg font-semibold ${item.href === "/estimate" ? "border border-[#BBD8ED] bg-[#E6F3FB] text-[#0759D6]" : linkColor(matches(pathname,item.href))}`}>{item.label}<ArrowUpRight size={18} aria-hidden="true"/></Link>;
              const expanded = mobileGroup === item.id;
              return <div key={item.id} className="rounded-xl border border-[#E5DED3]">
                <button type="button" aria-expanded={expanded} aria-controls={"creto-mobile-" + item.id} onClick={() => setMobileGroup(expanded ? null : item.id)} className={`flex min-h-12 w-full items-center justify-between px-3 py-3 text-left text-lg font-semibold ${linkColor(item.children.some(child => matches(pathname,child.href)) || expanded)}`}>{item.label}<ChevronDown size={20} aria-hidden="true" className={expanded ? "rotate-180" : ""}/></button>
                <div id={"creto-mobile-" + item.id} hidden={!expanded}>
                  <div className="space-y-1 px-3 pb-3">
                    {item.children.map(child => <Link key={child.href} href={child.href} onClick={closeMenus} aria-current={pathname === child.href ? "page" : undefined} className={`block rounded-lg px-3 py-3 text-sm ${matches(pathname,child.href) ? "bg-[#E6F3FB] text-[#0759D6]" : "bg-white/70 text-[#26354A]"}`}><span className="block font-semibold">{child.label}</span><span className="mt-1 block text-xs leading-5 text-[#405673]">{child.description}</span></Link>)}
                  </div>
                </div>
              </div>;
            })}
            <Link href="/contact" onClick={closeMenus} aria-current={pathname === "/contact" ? "page" : undefined} className="mt-3 flex min-h-12 items-center justify-between rounded-full bg-[#0759D6] px-5 py-3 font-semibold text-white">Start a project / Contact <ArrowUpRight size={18} aria-hidden="true"/></Link>
          </nav>
          <p className="mt-auto shrink-0 border-t border-[#E5DED3] pt-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#526278]">Technology · Design · Growth</p>
        </div>, document.body
      )}
    </>
  );
}
