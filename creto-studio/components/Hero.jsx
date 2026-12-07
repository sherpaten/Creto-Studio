"use client";

import dynamic from "next/dynamic";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Component, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { allowsPointerMotion } from "./usePointerMotion";
import useMotionSense from "./useMotionSense";

const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

// Isolate GPU/driver failures to the decorative canvas, never the page.
class HeroGraphicsBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function canRenderWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", { alpha: true });
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

const headline = ["Digital Products.", "Built for What's Next."];

export default function Hero() {
  const [showHero3D, setShowHero3D] = useState(false);
  const sense = useMotionSense();
  const lightX = useMotionValue(0);
  const lightY = useMotionValue(0);
  const lightOpacity = useMotionValue(0);
  const glowX = useSpring(lightX, { stiffness: 140, damping: 25 });
  const glowY = useSpring(lightY, { stiffness: 140, damping: 25 });
  const glowOpacity = useSpring(lightOpacity, { stiffness: 150, damping: 25 });

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let supported;
    const update = () => {
      if (media.matches && supported === undefined) supported = canRenderWebGL();
      setShowHero3D(media.matches && supported === true);
      lightOpacity.set(0);
      glowOpacity.jump(0);
    };
    const clear = () => { lightOpacity.set(0); glowOpacity.jump(0); };
    update();
    media.addEventListener("change", update);
    window.addEventListener("blur", clear);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("blur", clear);
    };
  }, [lightOpacity, glowOpacity]);

  function moveLight(event) {
    if (!allowsPointerMotion(event)) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (lightOpacity.get() === 0) { glowX.jump(x); glowY.jump(y); }
    lightX.set(x);
    lightY.set(y);
    lightOpacity.set(1);
  }

  return (
    <section ref={sense.heroRef} data-creto-motion="hero" onPointerMove={moveLight} onPointerLeave={() => lightOpacity.set(0)} onPointerCancel={() => lightOpacity.set(0)} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#04132D] pt-24 sm:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_18%,rgba(0,91,220,.30),transparent_45%),radial-gradient(ellipse_at_85%_72%,rgba(0,190,255,.12),transparent_38%),linear-gradient(120deg,#04132D_0%,#061D46_58%,#03112A_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[.13]" style={{ backgroundImage: "linear-gradient(rgba(93,177,255,.22) 1px, transparent 1px),linear-gradient(90deg,rgba(93,177,255,.22) 1px,transparent 1px)", backgroundSize: "64px 64px", maskImage: "linear-gradient(to bottom,black,transparent 90%)" }} />
      <motion.div aria-hidden="true" data-creto-motion-light className="pointer-events-none absolute left-0 top-0" style={{ x: glowX, y: glowY, opacity: glowOpacity }}>
        <div className="h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgba(32,185,255,.16) 0%, rgba(7,89,214,.08) 35%, transparent 70%)" }} />
      </motion.div>
      <motion.div aria-hidden="true" data-creto-parallax="near" style={sense.near} className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-[#0759D6]/20 blur-[100px]" />
      <motion.div aria-hidden="true" data-creto-parallax="far" style={sense.far} className="pointer-events-none absolute right-[-10rem] top-1/4 h-[34rem] w-[34rem] rounded-full border border-[#20A8FF]/20 bg-[radial-gradient(circle,rgba(0,119,255,.13),transparent_68%)]" />
      <div className="pointer-events-none absolute right-[-6rem] top-[18%] h-[30rem] w-[30rem] opacity-60 sm:right-[1%] lg:right-[3%]">
        {showHero3D && <HeroGraphicsBoundary><Hero3D className="h-full w-full" /></HeroGraphicsBoundary>}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-10 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-[#43B9FF]/25 bg-[#0A2A58]/65 px-3 py-2 text-[9px] font-bold uppercase tracking-[.16em] text-[#8BD8FF] sm:mb-7 sm:px-4 sm:text-xs sm:tracking-[.23em]">
            <Sparkles size={14} className="shrink-0 text-[#16B9FF]" /> Technology · Design · Growth
          </div>

          <h1 className="max-w-4xl text-[clamp(2.65rem,10.8vw,4.25rem)] font-bold leading-[1.04] tracking-[-.055em] text-white sm:text-6xl lg:text-[5.15rem]">
            {headline.map((line, i) => (
              <span key={line} className={i === 1 ? "block bg-gradient-to-r from-[#168BFF] via-[#20B9FF] to-[#A5E8FF] bg-clip-text text-transparent" : "block"}>
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-blue-100/75 sm:mt-7 sm:text-lg sm:leading-8">
            From high-performing websites and mobile apps to e-commerce, AI-powered software and digital growth — we turn ambitious ideas into useful digital experiences.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link href="/contact" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#0759D6] to-[#0878E8] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_34px_rgba(0,111,255,.28)] transition hover:-translate-y-1 hover:shadow-[0_16px_42px_rgba(0,160,255,.35)] sm:w-auto sm:px-7 sm:py-4">
              Start a project <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </Link>
            <Link href="/projects" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#39BFFF]/60 hover:bg-white/[.08] sm:w-auto sm:px-7 sm:py-4">
              Explore our work <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-4 gap-y-2 text-[11px] font-medium text-blue-100/55 sm:mt-12 sm:gap-x-7 sm:gap-y-3 sm:text-xs">
            <span>Web & Mobile</span><span className="text-[#20B9FF]">/</span><span>AI & Software</span><span className="text-[#20B9FF]">/</span><span>Digital Growth</span>
          </div>
          {sense.available && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-blue-100/70">
              <button type="button" data-creto-motion-sense aria-pressed={sense.status === "on" || sense.status === "waiting"} disabled={sense.status === "requesting"} onClick={sense.toggle} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#43B9FF]/25 bg-[#0A2A58]/65 px-3 text-[#8BD8FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79CFFF] disabled:opacity-60">
                <Sparkles size={13} aria-hidden="true" /> {sense.status === "on" || sense.status === "waiting" ? "Turn off phone motion" : sense.status === "requesting" ? "Requesting permission…" : "Enable phone motion"}
              </button>
              <span role="status">{sense.status === "denied" ? "Permission not granted. Motion remains off." : sense.status === "unavailable" ? "No sensor data. Motion remains off." : sense.status === "waiting" ? "Connecting to motion sensor…" : sense.status === "on" ? "Motion on · device only" : "Optional · stays on your device"}</span>
            </div>
          )}
        </div>

        <div className="relative hidden min-h-[430px] items-center justify-center lg:flex">
          <div className="absolute h-[360px] w-[360px] rounded-full border border-[#27B7FF]/25 shadow-[0_0_90px_rgba(0,119,255,.12)]" />
          <div className="absolute h-[290px] w-[290px] rounded-full border border-dashed border-[#54C7FF]/30" />
          <div className="absolute h-[220px] w-[220px] rounded-full bg-gradient-to-br from-[#0878E8]/25 to-[#13D4F5]/10 blur-2xl" />
          <div className="relative flex h-52 w-52 items-center justify-center rounded-[2.5rem] border border-[#62CFFF]/30 bg-gradient-to-br from-[#0C4EAA]/55 via-[#061E48]/90 to-[#04132D]/90 shadow-[0_30px_100px_rgba(0,120,255,.25)] backdrop-blur-xl">
            <Image src="/logo.png" alt="Creto Studio logo" width={160} height={107} sizes="160px" loading="lazy" className="w-40 rounded-xl bg-white p-2 shadow-2xl" />
            <span className="absolute -right-7 top-7 h-3 w-3 rounded-full bg-[#17C7FF] shadow-[0_0_24px_#17C7FF]" />
            <span className="absolute -bottom-4 left-8 h-2 w-2 rounded-full bg-[#0878E8] shadow-[0_0_20px_#0878E8]" />
          </div>
          <div className="absolute right-0 top-12 rounded-2xl border border-white/10 bg-[#071D43]/80 px-4 py-3 shadow-xl backdrop-blur-xl">
            <p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#6CCEFF]">Our focus</p>
            <p className="mt-1 text-sm font-semibold text-white">Ideas into impact.</p>
          </div>
          <div className="absolute bottom-10 left-0 rounded-2xl border border-white/10 bg-[#071D43]/80 px-4 py-3 shadow-xl backdrop-blur-xl">
            <p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#6CCEFF]">Built around you</p>
            <p className="mt-1 text-sm font-semibold text-white">Design · Build · Grow</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs tracking-wide text-blue-100/55 lg:flex animate-bounce">
        <ChevronDown size={15} /> Scroll to explore
      </div>
    </section>
  );
}
