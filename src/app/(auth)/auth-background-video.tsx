"use client";

import { useEffect, useState } from "react";

export function AuthBackgroundVideo() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (!enabled) return null;

  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      preload="none"
      poster="/projectpulse-code-loop-poster.jpg"
      className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-[0.82]"
      aria-hidden
    >
      <source src="/projectpulse-code-loop.mp4" type="video/mp4" />
    </video>
  );
}
