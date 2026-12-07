"use client";

import { motion } from "framer-motion";
import { usePointerDepth } from "./usePointerMotion";

export default function TiltCard({ children, className = "" }) {
  const { style, move, reset } = usePointerDepth(4);
  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}
