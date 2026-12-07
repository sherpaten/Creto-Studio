"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

const mobileQuery = "(pointer: coarse) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)";
const scrollQuery = "(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
const angleDelta = (value, start) => ((value - start + 540) % 360) - 180;

export default function useMotionSense() {
  const heroRef = useRef(null);
  const permissionRun = useRef(0);
  const [available, setAvailable] = useState(false);
  const [status, setStatus] = useState("off");
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const scrollY = useMotionValue(0);
  const smoothX = useSpring(tiltX, { stiffness: 120, damping: 25 });
  const smoothY = useSpring(tiltY, { stiffness: 120, damping: 25 });
  const smoothScroll = useSpring(scrollY, { stiffness: 140, damping: 30 });
  const decorY = useTransform(() => clamp(smoothY.get(), 20) + clamp(smoothScroll.get(), 24));
  const decorX = useTransform(smoothX, value => clamp(value, 20));
  const oppositeX = useTransform(smoothX, value => -clamp(value, 20) * 0.55);
  const oppositeY = useTransform(() => -clamp(smoothY.get(), 20) * 0.55 - clamp(smoothScroll.get(), 24) * 0.5);

  useEffect(() => {
    const mobile = window.matchMedia(mobileQuery);
    const update = () => {
      const supported = window.isSecureContext && typeof window.DeviceOrientationEvent !== "undefined" && mobile.matches;
      setAvailable(supported);
      if (!supported) {
        permissionRun.current++;
        setStatus("off");
      }
    };
    update();
    mobile.addEventListener("change", update);
    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps -- Invalidate the latest in-flight permission request on unmount.
      permissionRun.current++;
      mobile.removeEventListener("change", update);
    };
  }, []);

  // Permission is requested directly from the user's button gesture.
  async function toggle() {
    if (status === "on" || status === "waiting") {
      permissionRun.current++;
      setStatus("off");
      return;
    }
    if (!available || status === "requesting") return;
    const run = ++permissionRun.current;
    setStatus("requesting");
    try {
      const sensor = window.DeviceOrientationEvent;
      const granted = typeof sensor.requestPermission !== "function" ||
        (await sensor.requestPermission()) === "granted";
      if (run !== permissionRun.current) return;
      setStatus(granted ? "waiting" : "denied");
    } catch {
      if (run === permissionRun.current) setStatus("denied");
    }
  }

  const active = status === "waiting" || status === "on";
  useEffect(() => {
    if (!active || !available) {
      tiltX.set(0); tiltY.set(0); smoothX.jump(0); smoothY.jump(0);
      return;
    }
    let baseline = null;
    let frame = 0;
    let latest = null;
    let expiry;
    const clear = () => {
      baseline = null; latest = null;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      tiltX.set(0); tiltY.set(0); smoothX.jump(0); smoothY.jump(0);
    };
    const onOrientation = event => {
      if (document.hidden || !window.matchMedia(mobileQuery).matches ||
          !Number.isFinite(event.beta) || !Number.isFinite(event.gamma)) return;
      if (!baseline) {
        baseline = { beta: event.beta, gamma: event.gamma };
        clearTimeout(expiry);
        setStatus("on");
      }
      latest = { beta: event.beta, gamma: event.gamma };
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        if (!latest || !baseline) return;
        tiltX.set(clamp(angleDelta(latest.gamma, baseline.gamma) * 0.8, 20));
        tiltY.set(clamp(angleDelta(latest.beta, baseline.beta) * 0.8, 20));
      });
    };
    const onVisibility = () => { if (document.hidden) clear(); };
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    window.addEventListener("orientationchange", clear);
    document.addEventListener("visibilitychange", onVisibility);
    expiry = setTimeout(() => setStatus("unavailable"), 3500);
    return () => {
      clearTimeout(expiry);
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("orientationchange", clear);
      document.removeEventListener("visibilitychange", onVisibility);
      clear();
    };
  }, [active, available, tiltX, tiltY, smoothX, smoothY]);

  // Decorative scroll depth only; no text or controls move. No scroll
  // hijacking, no layout changes, and no listener on reduced-motion devices.
  useEffect(() => {
    const media = window.matchMedia(scrollQuery);
    let frame = 0;
    function update() {
      frame = 0;
      if (!media.matches || document.hidden) return;
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect || rect.bottom <= 0 || rect.top >= window.innerHeight) return;
      scrollY.set(Math.max(0, Math.min(24, -rect.top * 0.07)));
    }
    const schedule = () => { if (media.matches && !frame) frame = requestAnimationFrame(update); };
    const sync = () => {
      window.removeEventListener("scroll", schedule);
      if (frame) cancelAnimationFrame(frame);
      frame = 0; scrollY.set(0); smoothScroll.jump(0);
      if (media.matches) { window.addEventListener("scroll", schedule, { passive: true }); schedule(); }
    };
    sync();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [scrollY, smoothScroll]);

  return { heroRef, available, status, toggle,
    near: { x: decorX, y: decorY },
    far: { x: oppositeX, y: oppositeY } };
}
