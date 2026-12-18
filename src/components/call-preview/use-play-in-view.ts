"use client";

import { useEffect, useRef, useState } from "react";

/** How long the finished call stays readable before it replays, in ms. */
const HOLD = 3000;
const FADE = 400;

/**
 * Holds the call animation at its first frame until the element scrolls into
 * view, then repeats it for as long as it stays there. Spread `data-play` on
 * the element; globals.css does the rest.
 */
export function usePlayInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setHasEntered(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element || !isVisible) return;
    return repeatCall(element);
  }, [isVisible]);

  return { ref, "data-play": hasEntered ? "playing" : "waiting" } as const;
}

/** Replays the call each time it has finished and been held. Returns a stop function. */
function repeatCall(element: HTMLElement) {
  let timer: ReturnType<typeof setTimeout>;
  let finishedAt: number | null = null;

  // Polling copes with tab changes, which restart the animations by themselves.
  function check() {
    timer = setTimeout(check, 250);
    const animations = callAnimations(element);
    const isFinished =
      animations.length > 0 &&
      animations.every(({ playState }) => playState === "finished");

    if (!isFinished) {
      finishedAt = null;
    } else if (finishedAt === null) {
      finishedAt = performance.now();
    } else if (performance.now() - finishedAt >= HOLD) {
      finishedAt = null;
      clearTimeout(timer);
      fadeOut(animations);
      timer = setTimeout(() => {
        for (const animation of animations) {
          animation.currentTime = 0;
          animation.play();
        }
        check();
      }, FADE);
    }
  }

  check();
  return () => clearTimeout(timer);
}

/**
 * The animations that tell the visible call's story. The endless pulse and any
 * switched-out (inert) calls are left alone.
 */
function callAnimations(element: HTMLElement) {
  return element
    .getAnimations({ subtree: true })
    .filter(
      (animation): animation is CSSAnimation =>
        animation instanceof CSSAnimation &&
        animation.animationName.startsWith("call-") &&
        animation.animationName !== "call-pulse" &&
        animation.effect instanceof KeyframeEffect &&
        !animation.effect.target?.closest("[inert]"),
    );
}

function fadeOut(animations: CSSAnimation[]) {
  for (const { effect } of animations) {
    if (effect instanceof KeyframeEffect) {
      effect.target?.animate({ opacity: 0 }, { duration: FADE, easing: "ease-out" });
    }
  }
}
