"use client";

import { useEffect, useState } from "react";

export function PlaceVideo({ src, label }: { src: string; label: string }) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <video
      className="aspect-video w-full bg-ink"
      controls
      muted
      playsInline
      preload="metadata"
      autoPlay={!reduceMotion}
      aria-label={label}
    >
      <source src={src} />
    </video>
  );
}
