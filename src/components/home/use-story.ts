"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Steps through `durations` (ms per beat) on repeat while the element is on
 * screen. It rests on the last beat, the finished story, before playing and
 * whenever reduced motion is preferred.
 */
export function useStory<T extends HTMLElement>(durations: readonly number[]) {
  const ref = useRef<T>(null);
  const [beat, setBeat] = useState(durations.length - 1);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let hasStarted = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting && !hasStarted) {
          hasStarted = true;
          setBeat(0);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const isRunning = isVisible && !isPaused;

  useEffect(() => {
    if (!isRunning) return;
    const timer = setTimeout(
      () => setBeat((beat + 1) % durations.length),
      durations[beat],
    );
    return () => clearTimeout(timer);
  }, [beat, durations, isRunning]);

  return {
    ref,
    beat,
    isRunning,
    isPaused,
    togglePaused: () => setIsPaused(!isPaused),
  };
}
