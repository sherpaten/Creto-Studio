"use client";

import { useEffect } from "react";

// Enhance existing sections progressively; never hide content or intercept scroll.
export default function ScrollStory() {
  useEffect(() => {
    const root = document.querySelector("main");
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || typeof IntersectionObserver === "undefined" || media.matches) return;
    const panels = [...root.querySelectorAll(".creto-story-panel")];
    const active = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (media.matches || document.hidden || typeof entry.target.animate !== "function") continue;
        const animation = entry.target.animate(
          [{ opacity: .86, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 520, easing: "cubic-bezier(.2,.7,.2,1)" }
        );
        active.add(animation);
        animation.finished.then(() => active.delete(animation), () => active.delete(animation));
      }
    }, { threshold: .18 });
    panels.forEach(panel => observer.observe(panel));
    const cancel = () => { active.forEach(animation => animation.cancel()); active.clear(); };
    const sync = () => { if (media.matches) { cancel(); observer.disconnect(); } };
    const visibility = () => { if (document.hidden) cancel(); };
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect(); cancel();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  return null;
}
