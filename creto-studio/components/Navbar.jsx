"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Music, Music2 } from "lucide-react";
import MagneticButton from "./MagneticButton";
import GlassWave from "./GlassWave";
import { useSound } from "./SoundProvider";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "Projects", href: "/projects" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef(null);
  const drawer = useRef(null);
  const pathname = usePathname();
  const { musicMuted, toggleMusic } = useSound();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Restore the previous page scroll setting when the menu closes or unmounts.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trigger = menuButton.current;
    const panel = drawer.current;
    const focusables = () => Array.from(panel?.querySelectorAll("a[href], button:not([disabled]), [tabindex=\"0\"]") || []);
    focusables()[0]?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab") {
        const elements = focusables();
        const first = elements[0], last = elements.at(-1);
        if (!first) return;
        if (event.shiftKey && (document.activeElement === first || !panel?.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && (document.activeElement === last || !panel?.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  // Close the menu after Next.js completes a route change.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Close the mobile drawer when the external route changes.
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header data-creto-navbar className={`fixed inset-x-0 top-0 z-[70] border-b border-[#E5DED3] transition-shadow ${open ? "bg-[#FCFAF6]" : "bg-[#FCFAF6]"} ${scrolled && !open ? "shadow-[0_10px_35px_rgba(5,11,24,.10)]" : ""}`}>
        <GlassWave />
        <nav className="relative mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Creto Studio home" onClick={() => setOpen(false)} className="shrink-0">
            <Image src="/logo.png" alt="Creto Studio" width={144} height={96} priority sizes="144px" className="h-12 w-auto object-contain mix-blend-multiply" />
          </Link>

          <div className="hidden items-center gap-6 xl:flex">
            {links.map((link) => {
              const active = pathname === link.href || (link.href === "/services" && pathname.startsWith("/services/"));
              return (
                <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={`relative py-3 text-[15px] font-bold transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-current after:origin-left motion-safe:after:transition-transform ${active ? "text-[#0759D6] after:scale-x-100" : "text-[#26354A] hover:text-[#0759D6] after:scale-x-0 hover:after:scale-x-100"}`}>
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <button onClick={toggleMusic} aria-label={musicMuted ? "Play background music" : "Pause background music"} aria-pressed={!musicMuted} className="flex min-h-11 min-w-11 items-center justify-center text-[#26354A] transition hover:text-[#0759D6]">
              {musicMuted ? <Music2 size={19} /> : <Music size={19} />}
            </button>
            <MagneticButton>
              <Link href="/contact" className="hidden rounded-full border border-[#3AB8FF]/30 bg-gradient-to-r from-[#0759D6] to-[#0878E8] px-6 py-3 text-[15px] font-bold text-white shadow-[0_8px_28px_rgba(7,89,214,.28)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(32,185,255,.25)] lg:inline-flex">
                Start a project <span className="ml-2">↗</span>
              </Link>
            </MagneticButton>
            <button
              type="button"
              ref={menuButton}
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
              aria-expanded={open}
              aria-controls="creto-mobile-navigation"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-lg p-2 text-[#17243A] xl:hidden"
            >
              <Menu size={25} />
            </button>
          </div>
        </nav>
      </header>

      {open && typeof document !== "undefined" && createPortal(
        <div
          ref={drawer}
          id="creto-mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 flex h-[100dvh] w-screen flex-col overflow-y-auto bg-[#FCFAF6] px-6 pb-8 pt-5 text-[#17243A] sm:px-8 xl:hidden"
          style={{ zIndex: 2147483647, backgroundColor: "#FCFAF6", opacity: 1, isolation: "isolate", pointerEvents: "auto", overscrollBehavior: "contain" }}
        >
          <div className="flex h-[68px] min-h-[68px] shrink-0 items-center justify-between border-b border-[#E5DED3] pb-4">
            <Image src="/logo.png" alt="Creto Studio" width={144} height={96} priority sizes="144px" className="h-11 w-auto object-contain mix-blend-multiply" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DCD5CA] bg-[#FCFAF6] text-[#17243A] transition hover:border-[#54B8FF] hover:bg-[#F0EBE2] hover:text-[#0759D6]"
            >
              <X size={22} />
            </button>
          </div>

          <nav aria-label="Mobile page links" className="flex flex-1 flex-col justify-start gap-2 py-6 sm:gap-4 sm:py-10">
            {links.map((link) => {
              const active = pathname === link.href || (link.href === "/services" && pathname.startsWith("/services/"));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex w-full items-center justify-between border-b border-[#E5DED3] py-3 text-[clamp(1.65rem,7vw,2.5rem)] font-semibold tracking-tight transition-colors ${active ? "text-[#0759D6]" : "text-[#17243A] hover:text-[#0759D6]"}`}
                >
                  {link.label}
                  <span aria-hidden="true" className="mr-1 text-xl text-[#0759D6]">↗</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto shrink-0 border-t border-[#E5DED3] pt-5">
            <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#526278]">Technology · Design · Growth</p>
            <Link href="/contact" onClick={() => setOpen(false)} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0759D6]">
              Start a project <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
