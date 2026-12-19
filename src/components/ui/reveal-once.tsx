"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades its children in once, the first time they scroll into view. They are
 * rendered visible, so nothing is hidden without JavaScript, with reduced
 * motion, or when they are already on screen at load.
 */
export function RevealOnce({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"visible" | "hidden" | "revealing">(
    "visible",
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState((current) => (current === "hidden" ? "revealing" : current));
          observer.disconnect();
        } else {
          setState("hidden");
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={
        {
          visible: "",
          hidden: "opacity-0",
          revealing: "transition-opacity duration-500 ease-out",
        }[state]
      }
    >
      {children}
    </div>
  );
}
