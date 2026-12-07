"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring, useReducedMotion } from "framer-motion";

// Pointer coordinates stay in motion values, not React state.
const pointerQuery = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function allowsPointerMotion(event) {
  return event.pointerType === "mouse" && window.matchMedia(pointerQuery).matches;
}

export function usePointerDepth(strength = 3) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.6 });
  const rotateY = useSpring(rawY, { stiffness: 220, damping: 28, mass: 0.6 });

  function reset() {
    rawX.set(0);
    rawY.set(0);
  }

  useEffect(() => {
    const media = window.matchMedia(pointerQuery);
    const clear = () => { rawX.set(0); rawY.set(0); rotateX.jump(0); rotateY.jump(0); };
    media.addEventListener("change", clear);
    window.addEventListener("blur", clear);
    return () => {
      media.removeEventListener("change", clear);
      window.removeEventListener("blur", clear);
    };
  }, [rawX, rawY, rotateX, rotateY]);

  function move(event) {
    if (reduced || !allowsPointerMotion(event)) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const localX = clamp(event.clientX - rect.left, 0, rect.width);
    const localY = clamp(event.clientY - rect.top, 0, rect.height);
    x.set(localX);
    y.set(localY);
    rawX.set((0.5 - localY / rect.height) * strength * 2);
    rawY.set((localX / rect.width - 0.5) * strength * 2);
  }

  return { x, y, move, reset, style: { rotateX, rotateY, transformPerspective: 1000 } };
}
