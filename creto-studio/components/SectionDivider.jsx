"use client";

import { useEffect, useId, useRef } from "react";

// Fixed, deterministic particles keep server and client markup identical.
const particles = Array.from({ length: 64 }, (_, i) => ({
  x: i * 18.75 + 5,
  y: 36 + Math.sin(i * .71) * 15 + Math.sin(i * 2.17) * 7,
  r: i % 8 === 0 ? 2.6 : i % 3 === 0 ? 1.8 : 1.1,
  opacity: .28 + (i % 7) * .1,
}));

export default function SectionDivider({ variant = "metal", animated = false }) {
  const ref = useRef(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  useEffect(() => {
    const el = ref.current;
    if (!animated || !el || typeof IntersectionObserver === "undefined") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      el.dataset.active = String(visible && !document.hidden && !media.matches);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: .1 });
    observer.observe(el);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      el.dataset.active = "false";
    };
  }, [animated]);

  if (!animated) return <div className="creto-quiet-divider" data-creto-divider={variant} aria-hidden="true" />;

  return <div ref={ref} className={`creto-section-divider creto-divider-${variant}`} data-creto-divider={variant} data-active="false" aria-hidden="true">
    <svg viewBox="0 0 1200 72" preserveAspectRatio="none" focusable="false" aria-hidden="true">
      <defs>
        <linearGradient id={id+"metal"} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#07182F" stopOpacity=".1"/><stop offset=".46" stopColor="#102B4F"/><stop offset="1" stopColor="#07182F" stopOpacity=".15"/>
        </linearGradient>
        <linearGradient id={id+"glass"} x1="0" y1="0" x2="1" y2=".8">
          <stop stopColor="#0759D6" stopOpacity="0"/><stop offset=".35" stopColor="#0759D6" stopOpacity=".65"/><stop offset=".62" stopColor="#00C4F4" stopOpacity=".5"/><stop offset="1" stopColor="#0759D6" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id={id+"fade"}>
          <stop stopColor="white" stopOpacity="0"/><stop offset=".13" stopColor="white"/><stop offset=".87" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <mask id={id+"mask"}><rect width="1200" height="72" fill={`url(#${id}fade)`}/></mask>
      </defs>
      {variant === "metal" && <g mask={`url(#${id}mask)`}>
        <path d="M0 24 H370 L420 54 H1200 V72 H0Z" fill={`url(#${id}metal)`}/>
        <path d="M0 24 H370 L420 54 H1200" fill="none" stroke="#375573" strokeWidth="1" vectorEffect="non-scaling-stroke"/>
        <path d="M0 24 H370 L420 54 H1200" pathLength="100" className="creto-divider-metal-light" fill="none" stroke="#75D9FF" strokeWidth="1.6" vectorEffect="non-scaling-stroke"/>
        <path d="M380 12 L430 42 H1200 M395 5 L445 35 H1150" fill="none" stroke="#0759D6" strokeOpacity=".45" vectorEffect="non-scaling-stroke"/>
        <path d="M370 24 l6 4 -6 4 -6 -4Z" fill="#00C4F4" opacity=".75"/>
      </g>}
      {variant === "particles" && <g mask={`url(#${id}mask)`}>
        <path d="M0 36 H1200" stroke="#375573" strokeOpacity=".48" strokeWidth=".8" vectorEffect="non-scaling-stroke"/>
        <g className="creto-divider-particle-flow">{[0,1200].map(offset=><g key={offset} transform={`translate(${offset} 0)`}>{particles.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={p.r} opacity={p.opacity} fill={i%4===0?"#B9F5FF":"#20B9FF"}/>)}</g>)}</g>
      </g>}
      {variant === "ribbon" && <g mask={`url(#${id}mask)`} className="creto-divider-glass-flow">
        <path d="M-30 30 C250 -18 730 90 1230 24 L1230 42 C730 108 250 0 -30 46Z" fill={`url(#${id}glass)`} stroke="#75C8FF" strokeOpacity=".28" vectorEffect="non-scaling-stroke"/>
        <path d="M-30 52 C280 88 760 -20 1230 48 L1230 62 C760 -4 280 102 -30 66Z" fill={`url(#${id}glass)`} opacity=".5"/>
        <path d="M-30 30 C250 -18 730 90 1230 24" fill="none" stroke="#9DDEFF" strokeOpacity=".8" strokeWidth="1.2" vectorEffect="non-scaling-stroke"/>
      </g>}
    </svg>
  </div>;
}
