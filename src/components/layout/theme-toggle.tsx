"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/icon";
import { STORAGE_KEY } from "./theme-script";

type Theme = "light" | "dark";

const DARK_QUERY = "(prefers-color-scheme: dark)";

function systemTheme(): Theme {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  return chosen === "light" || chosen === "dark" ? chosen : systemTheme();
}

/** Choosing the device's own theme clears the override, so it's followed again. */
function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const followsSystem = theme === systemTheme();
  if (followsSystem) delete root.dataset.theme;
  else root.dataset.theme = theme;

  try {
    if (followsSystem) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY);
  const observer = new MutationObserver(onChange);
  // Keeps other open tabs in step.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    const { newValue } = event;
    if (newValue === "light" || newValue === "dark") {
      document.documentElement.dataset.theme = newValue;
    } else {
      delete document.documentElement.dataset.theme;
    }
  };

  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  media.addEventListener("change", onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, currentTheme, () => "light");

  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={theme === "dark"}
      onClick={() => applyTheme(currentTheme() === "dark" ? "light" : "dark")}
      className={`inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-control border border-divider bg-surface text-body transition-colors hover:text-headlines scripting-none:hidden ${className}`}
    >
      {/* CSS picks the icon, so it is right before hydration too. */}
      <Icon name="moon" className="size-5! dark:hidden" />
      <Icon name="sun" className="hidden size-5! dark:block" />
    </button>
  );
}
