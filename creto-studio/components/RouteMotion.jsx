"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Animate the committed page, not navigation itself. Never delay links,
// remount the route tree, intercept scrolling, or move focus.
export default function RouteMotion() {
  const pathname = usePathname();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || document.hidden) return;
    if (window.navigator.connection?.saveData) return;

    const main = document.querySelector("main");
    if (!main || typeof main.animate !== "function") return;

    // A short opacity-only reveal leaves layout, hit testing and scroll intact.
    const animation = main.animate(
      [{ opacity: 0.93 }, { opacity: 1 }],
      { duration: 180, easing: "ease-out" }
    );
    const cancel = () => animation.cancel();
    const onPreference = () => { if (reduced.matches) cancel(); };
    const onVisibility = () => { if (document.hidden) cancel(); };
    reduced.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      reduced.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", onVisibility);
      cancel();
    };
  }, [pathname]);

  return null;
}
