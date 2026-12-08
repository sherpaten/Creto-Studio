"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export default function AmbientMotionControl() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.cretoAmbientPaused = String(paused);
    return () => { delete root.dataset.cretoAmbientPaused; };
  }, [paused]);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => { root.dataset.cretoAmbientHidden = String(document.hidden); };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      delete root.dataset.cretoAmbientHidden;
    };
  }, []);

  return (
    <button type="button" className="creto-ambient-toggle"
      aria-label={paused ? "Resume decorative animations" : "Pause decorative animations"}
      title={paused ? "Resume decorative animations" : "Pause decorative animations"}
      onClick={() => setPaused(value => !value)}>
      {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
    </button>
  );
}
