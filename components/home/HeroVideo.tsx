"use client";

import { useEffect, useRef } from "react";

/**
 * Looping, muted background video for the home page hero. Fills its positioned parent.
 * Visitors who prefer reduced motion get a still (paused) frame instead of playback.
 *
 * `cropTop` / `cropBottom` hide that fraction of the video's height (e.g. a window title bar
 * or a Windows taskbar captured in a screen recording): the video is made taller than its box
 * and shifted up, so those strips fall outside the parent's overflow-hidden edge.
 */
export function HeroVideo({
  src, label, cropTop = 0, cropBottom = 0,
}: { src: string; label: string; cropTop?: number; cropBottom?: number }) {
  const visible = 1 - cropTop - cropBottom;
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const v = ref.current;
      if (!v) return;
      if (mq.matches) v.pause();
      else v.play().catch(() => {});
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      aria-label={label}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className="absolute left-0 w-full object-cover"
      style={{ height: `${100 / visible}%`, top: `${(-100 * cropTop) / visible}%` }}
    />
  );
}
