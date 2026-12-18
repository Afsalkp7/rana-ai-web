"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A line that draws itself once, when it first scrolls into view. The server
 * renders it complete, so it stays that way without JavaScript, with reduced
 * motion, or when it is already on screen at load.
 */
export function RulerLine({ className }: { className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"complete" | "hidden" | "drawing">(
    "complete",
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState((current) => (current === "hidden" ? "drawing" : current));
          observer.disconnect();
        } else {
          setState("hidden");
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`origin-left ${className} ${state === "hidden" ? "scale-x-0" : ""} ${
        state === "drawing" ? "transition-transform duration-600 ease-out" : ""
      }`}
    />
  );
}
