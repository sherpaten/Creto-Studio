import { useId } from "react";

export default function GlassWave({ footer = false }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradient = id + "glass";
  const second = id + "silk";
  return <div aria-hidden="true" className={footer ? "creto-glass-wave creto-footer-wave" : "creto-glass-wave creto-nav-wave"}>
    <svg viewBox={footer ? "0 0 1200 440" : "0 0 1200 160"} preserveAspectRatio="none" focusable="false">
      <defs>
        <linearGradient id={gradient}><stop stopColor="#0759d6" stopOpacity="0"/><stop offset=".52" stopColor="#168ff0" stopOpacity={footer ? ".38" : ".13"}/><stop offset=".78" stopColor="#75c8ff" stopOpacity={footer ? ".48" : ".36"}/><stop offset="1" stopColor="#a4ddf4" stopOpacity=".04"/></linearGradient>
        <linearGradient id={second} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#20b9ff" stopOpacity=".02"/><stop offset=".55" stopColor="#0878e8" stopOpacity=".23"/><stop offset="1" stopColor="#9ddeff" stopOpacity=".38"/></linearGradient>
      </defs>
      {footer ? <>
        <g className="creto-glass-drift"><path d="M-80 400 C180 30 580 510 1280 -65 L1280 20 C590 600 180 130 -80 475Z" fill={`url(#${gradient})`}/><path d="M-80 400 C180 30 580 510 1280 -65" fill="none" stroke="#75c8ff" strokeOpacity=".35"/><path className="creto-glass-travel" d="M-80 400 C180 30 580 510 1280 -65" pathLength="100" fill="none" stroke="#b9f5ff" strokeOpacity=".7" strokeWidth="2"/></g>
        <g className="creto-glass-drift-secondary"><path d="M-60 520 C350 140 590 390 1280 45 L1280 115 C590 470 350 220 -60 580Z" fill={`url(#${second})`}/><path d="M-60 520 C350 140 590 390 1280 45" fill="none" stroke="#9ddeff" strokeOpacity=".27"/></g>
      </> : <g className="creto-glass-nav-drift">
        <path d="M260 185 C530 -70 750 185 1250 -55 L1250 10 C850 240 600 5 400 190Z" fill={`url(#${gradient})`}/>
        <path d="M400 170 C620 -15 840 130 1250 -20" fill="none" stroke="#75c8ff" strokeOpacity=".5" strokeWidth="1.5"/>
        <path d="M480 185 C680 0 910 150 1260 0" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="2"/>
      </g>}
    </svg>
    {!footer && <div className="creto-glass-nav-shine"/>}
  </div>;
}
