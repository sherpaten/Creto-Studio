"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { allowsPointerMotion } from "./usePointerMotion";

export default function MagneticButton({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  function handleMouseMove(e) {
    if (reduced || !allowsPointerMotion(e) || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set(Math.max(-10, Math.min(10, (e.clientX - centerX) * strength)));
    y.set(Math.max(-6, Math.min(6, (e.clientY - centerY) * strength)));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMouseMove}
      onPointerLeave={handleMouseLeave}
      onPointerCancel={handleMouseLeave}
      style={{ x: reduced ? 0 : springX, y: reduced ? 0 : springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}